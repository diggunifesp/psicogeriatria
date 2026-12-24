const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const dist = path.join(__dirname,'../dist');
const scripts = ['data','formulary','psychiatrienet','psychiatrienet-switches','psychiatrienet-combinations','switch-guide'];
const site = vm.createContext();
for(const script of scripts) {
  vm.runInContext(readFileSync(path.join(dist,script+'.js'),'utf8'),site,{filename:script+'.js'});
}
const {switchGuidePlan,switchGuideCatalog,switchGuideChoice,switchGuideModeForDrug,switchGuideModeFallback,psychiatrienetSwitches} = vm.runInContext(
  '({switchGuidePlan,switchGuideCatalog,switchGuideChoice,switchGuideModeForDrug,switchGuideModeFallback,psychiatrienetSwitches})',site,
);
const base = 'https://www.psychiatrienet.nl/switchdetail/';

test('protocols retain source and destination in the selected order',()=>{
  const cases = [
    ['antidepressant','sertraline','vortioxetine','sertraline-vortioxetine'],
    ['antidepressant','vortioxetine','sertraline','vortioxetine-sertraline'],
    ['antipsychotic','quetiapine','aripiprazole','quetiapine-partial-agonist'],
    ['antipsychotic','brexpiprazole','aripiprazole','partial-agonist-partial-agonist'],
    ['antipsychotic','ziprasidone','olanzapine','rest-ap-olanzapine'],
  ];
  for(const [mode,from,to,slug] of cases) {
    assert.equal(switchGuidePlan(mode,'switch',from,to).url,base+slug);
  }
});

test('each pair covered by the source displays an orientation',()=>{
  const expectedCoverage={antidepressant:342,antipsychotic:132};
  const referenced=new Set();
  for(const [mode,catalog] of Object.entries(switchGuideCatalog)) {
    assert.equal(switchGuideChoice(catalog).length,catalog.length);
    let count = 0;
    for(const from of catalog) {
      for(const to of catalog) {
        const plan = switchGuidePlan(mode,'switch',from,to);
        const pair=mode+' '+from+' → '+to;
        if(plan.adapted&&!plan.url) {
          assert.equal(new Set([from,to]).has('venlafaxine'),true,pair);
          assert.equal(plan.actions.length,2,pair);
          assert.match(plan.notice,/não tem roteiro para este par/);
          count++;
          continue;
        }
        if(!plan.url) {
          assert.ok(plan.table || from===to);
          assert.equal(plan.actions?.length??0,0);
          continue;
        }
        assert.notEqual(from,to);
        count++;
        const slug = plan.url.slice(base.length);
        referenced.add(slug);
        assert.ok(psychiatrienetSwitches[slug],pair);
        assert.equal(plan.actions.length,2,pair);
        assert.ok(plan.actions.every(item=>item.items.length),pair);
        assert.equal(plan.message,null,pair);
        if(plan.actions.length) assert.match(plan.reviewedOn,/^\d{2}\/\d{2}\/\d{4}$/);
      }
    }
    assert.equal(count,expectedCoverage[mode]);
  }
  assert.equal(referenced.size,417);
  assert.deepEqual([...referenced].sort(),Object.keys(psychiatrienetSwitches).sort());
});

test('switch catalog no longer exposes mood combinations or standalone suspension',()=>{
  assert.deepEqual(Object.keys(switchGuideCatalog),['antidepressant','antipsychotic']);
  assert.equal(switchGuideModeForDrug('gabapentin'),undefined);
  assert.equal(switchGuideModeForDrug('quetiapine'),'antipsychotic');
  assert.equal(switchGuideModeForDrug('lithium'),undefined);
  assert.equal(switchGuidePlan('mood','switch','valproate','lamotrigine'),null);
  assert.equal(switchGuidePlan('mood','switch','quetiapine','olanzapine').url,base+'quetiapine-olanzapine');
  assert.equal(switchGuidePlan('antidepressant','stop','sertraline',null),null);
  assert.equal(switchGuidePlan('antidepressant','start',null,'sertraline'),null);
  assert.equal(switchGuidePlan('antipsychotic','stop','quetiapine',null),null);
  assert.equal(switchGuideModeFallback('mood','lithium'),'antidepressant');
  assert.equal(switchGuideModeFallback('mood','quetiapine'),'antipsychotic');
  assert.equal(switchGuideModeFallback('stop'),'antidepressant');
});

test('preserves the timetable, doses and direction of specific protocols',()=>{
  const citalopram=switchGuidePlan('antidepressant','switch','citalopram','trazodone');
  assert.match(citalopram.actions[0].items.join(' '),/Dia 1.*50%.*Dia 8.*Suspender/);
  assert.match(citalopram.actions[1].items.join(' '),/Dia 1.*50%.*Dia 8.*100%.*dia 9/);
  assert.match(citalopram.cautions[0],/150 mg\/dia/);
  const reverse=switchGuidePlan('antidepressant','switch','trazodone','citalopram');
  assert.match(reverse.cautions[0],/20 mg\/dia/);

  const clozapine=switchGuidePlan('antipsychotic','switch','haloperidol','clozapine');
  assert.match(clozapine.actions[1].items.join(' '),/Dia 1.*12,5 mg.*Dia 2.*25 mg.*Dias 3 a 15/);
  const partial=switchGuidePlan('antipsychotic','switch','quetiapine','aripiprazole');
  assert.match(partial.actions[0].items.join(' '),/Semana 4.*12,5%.*Dia 28/);
  assert.match(partial.actions[1].title,/Aripiprazol/);

  const absent=switchGuidePlan('antipsychotic','switch','chlorpromazine','olanzapine');
  assert.match(absent.message,/não traz um roteiro/);
  assert.equal(absent.actions?.length??0,0);
});

test('desvenlafaxine uses the corresponding direction with local doses and MAOI intervals',()=>{
  const from=switchGuidePlan('antidepressant','switch','desvenlafaxine','sertraline');
  assert.equal(from.url,base+'venlafaxine-sertraline');
  assert.match(from.actions[0].items.join(' '),/100 para 50 mg\/dia/);
  assert.match(from.actions[0].items.join(' '),/50 mg\/dia, individualizar/);
  const to=switchGuidePlan('antidepressant','switch','sertraline','desvenlafaxine');
  assert.equal(to.url,base+'sertraline-venlafaxine');
  assert.match(to.actions[1].items[0],/Dia 9.*50 mg\/dia/);
  assert.doesNotMatch(to.actions[1].items.join(' '),/37,5|75 mg|25 mg/);
  assert.ok(to.refs.includes('doseDesvenlafaxine'));
  assert.match(switchGuidePlan('antidepressant','switch','desvenlafaxine','tranylcypromine').actions[1].items[0],/7 dias/);
  assert.match(switchGuidePlan('antidepressant','switch','tranylcypromine','desvenlafaxine').actions[1].items[0],/14 dias/);
});

test('reports verified washout differences without losing access to the source steps',()=>{
  const plan=switchGuidePlan('antidepressant','switch','venlafaxine','tranylcypromine');
  assert.equal(plan.referenceOnly,true);
  assert.match(plan.notice,/mínimo de 7 dias/);
  assert.match(plan.actions[1].items.join(' '),/5 dias/);
});
