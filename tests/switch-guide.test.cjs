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
const {switchGuidePlan,switchGuideCatalog,switchGuideChoice,switchGuideModeForDrug,psychiatrienetAntidepressants,psychiatrienetSwitches,psychiatrienetCombinations} = vm.runInContext(
  '({switchGuidePlan,switchGuideCatalog,switchGuideChoice,switchGuideModeForDrug,psychiatrienetAntidepressants,psychiatrienetSwitches,psychiatrienetCombinations})',site,
);
const base = 'https://www.psychiatrienet.nl/switchdetail/';

test('protocols retain source and destination in the selected order',()=>{
  const cases = [
    ['antidepressant','sertraline','vortioxetine','sertraline-vortioxetine'],
    ['antidepressant','vortioxetine','sertraline','vortioxetine-sertraline'],
    ['antipsychotic','quetiapine','aripiprazole','quetiapine-partial-agonist'],
    ['antipsychotic','brexpiprazole','aripiprazole','partial-agonist-partial-agonist'],
    ['antipsychotic','ziprasidone','olanzapine','rest-ap-olanzapine'],
    ['mood','valproate','lamotrigine','combining-valproic-acid-lamotrigine'],
    ['mood','lamotrigine','valproate','combining-lamotrigine-valproic-acid'],
  ];
  for(const [mode,from,to,slug] of cases) {
    assert.equal(switchGuidePlan(mode,'switch',from,to).url,base+slug);
  }
});

test('each pair covered by the source displays an orientation',()=>{
  const expectedCoverage={antidepressant:342,antipsychotic:132,mood:110};
  const referenced=new Set();
  const combinationReferences=new Set();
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
        if(mode!=='mood') {
          referenced.add(slug);
          assert.ok(psychiatrienetSwitches[slug],pair);
          assert.equal(plan.actions.length,2,pair);
          assert.ok(plan.actions.every(item=>item.items.length),pair);
          assert.equal(plan.message,null,pair);
        } else {
          combinationReferences.add(slug);
          assert.ok(psychiatrienetCombinations[slug],pair);
          assert.ok(plan.actions.length || plan.cautions.length,pair);
          assert.equal(plan.message,null,pair);
        }
        if(plan.actions.length) assert.match(plan.reviewedOn,/^\d{2}\/\d{2}\/\d{4}$/);
      }
    }
    assert.equal(count,expectedCoverage[mode]);
  }
  assert.equal(referenced.size,417);
  assert.deepEqual([...referenced].sort(),Object.keys(psychiatrienetSwitches).sort());
  assert.deepEqual([...combinationReferences].sort(),Object.keys(psychiatrienetCombinations).sort());
});

test('mood combinations distinguish the medication in use from the drug being added',()=>{
  const addLamotrigine=switchGuidePlan('mood','switch','valproate','lamotrigine');
  assert.match(addLamotrigine.actions.find(action=>action.tone==='start').title,/Adicionar Lamotrigina/);
  assert.match(addLamotrigine.actions.find(action=>action.tone==='monitor').items[0],/Após 1 semana.*Dosar valproato/);
  const addValproate=switchGuidePlan('mood','switch','lamotrigine','valproate');
  assert.match(addValproate.actions.find(action=>action.tone==='adjust').items[0],/Reduzir a lamotrigina para 50%/);

  const addCarbamazepine=switchGuidePlan('mood','switch','lamotrigine','carbamazepine');
  assert.match(addCarbamazepine.actions.find(action=>action.tone==='start').items[0],/200 mg\/dia/);
  assert.match(addCarbamazepine.actions.find(action=>action.tone==='monitor').items[0],/Após 2 semanas/);
});

test('combination results preserve cautions, missing guidance and the full source catalogue',()=>{
  assert.ok(switchGuideChoice(switchGuideCatalog.mood).some(([id,name])=>id==='topiramate'&&name==='Topiramato'));
  assert.equal(switchGuideModeForDrug('gabapentin'),'mood');
  assert.equal(switchGuideModeForDrug('quetiapine'),'antipsychotic');
  const discouraged=switchGuidePlan('mood','switch','olanzapine','quetiapine');
  assert.equal(discouraged.actions[0].tone,'alert');
  assert.ok(discouraged.actions.every(action=>action.tone!=='start'));
  assert.match(switchGuidePlan('mood','switch','valproate','topiramate').notice,/hiperamonemia/);
  const unspecified=switchGuidePlan('mood','switch','carbamazepine','lithium');
  assert.match(unspecified.notice,/sem indicar uma dose inicial/);
  assert.ok(unspecified.cautions.some(item=>item.includes('neurotoxicidade')));
  const absent=switchGuidePlan('mood','switch','oxcarbazepine','lithium');
  assert.match(absent.message,/não traz um roteiro/);
  assert.ok(!absent.url);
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

test('standalone suspension remains distinct from switching',()=>{
  for(const id of psychiatrienetAntidepressants) {
    const stop = switchGuidePlan('antidepressant','stop',id,null);
    assert.equal(stop.url,base+'stop-'+id);
    assert.ok(stop.actions.length);
  }
  assert.equal(switchGuidePlan('antidepressant','start',null,'sertraline'),null);
  assert.equal(switchGuidePlan('antipsychotic','stop','quetiapine',null),null);
  assert.equal(switchGuidePlan('mood','stop','lithium',null),null);
  assert.equal(switchGuidePlan('antidepressant','switch','sertraline',null),null);
  const stop = switchGuidePlan('antidepressant','stop','bupropion',null);
  const change = switchGuidePlan('antidepressant','switch','bupropion','fluoxetine');
  assert.match(stop.actions[0].items[0],/25%/);
  assert.match(change.actions[0].items[0],/Dia 1/);
});
