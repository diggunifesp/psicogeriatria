const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const site = vm.createContext();
for(const name of ['data','formulary','clinical-catalog','clinical-safety','syndromes','cognitive','clinical','monitoring','transitions','psychiatrienet','psychiatrienet-combinations','associations']) {
  vm.runInContext(readFileSync(path.join(__dirname,'../dist',name+'.js'),'utf8'),site,{filename:name+'.js'});
}
const {associationPlan,associationBaseIds,associationContexts,associationSusAccess,associationPairGuidance,associationOptionPairGuidance,associationRegimenPairGuidance,clinicalPlan,interactionFindings,drugs,sources,risks,safety} =
  vm.runInContext('({associationPlan,associationBaseIds,associationContexts,associationSusAccess,associationPairGuidance,associationOptionPairGuidance,associationRegimenPairGuidance,clinicalPlan,interactionFindings,drugs,sources,risks,safety})',site);

function plan(overrides={}) {
  return associationPlan({
    context:'unipolar',base:'sertraline',stage:'partial',cog:'preserved',
    adequacy:'yes',weeks:'6',trials:'2',ids:[],symptoms:new Set(),risks:new Set(),
    bipolarHistory:new Set(),bipolarReviewed:true,opioids:false,urgent:false,...overrides,
  });
}
const ids=result=>Array.from(result.options,option=>option.id);

test('the initial view and incomplete cases do not generate therapeutic options',()=>{
  for(const field of ['context','base','stage','cog']) assert.deepEqual(ids(plan({[field]:''})),[]);
});
test('adequacy, response and treatment trajectory gate antidepressant augmentation',()=>{
  for(const adequacy of ['', 'unknown','no']) assert.deepEqual(ids(plan({adequacy})),[]);
  for(const stage of ['intolerant','stable','review']) assert.deepEqual(ids(plan({stage})),[]);
  assert.deepEqual(ids(plan({weeks:'2'})),[]);
  assert.ok(ids(plan({weeks:''})).includes('aripiprazole'));
  assert.deepEqual(ids(plan({trials:'1'})),['aripiprazole','bupropion']);
  assert.deepEqual(ids(plan()),['aripiprazole','bupropion','brexpiprazole','lithium']);
});
test('psychotic depression permits initial combination without failed monotherapy',()=>{
  const initial=plan({context:'psychoticDepression',stage:'review',adequacy:'',weeks:'0',trials:''});
  assert.deepEqual(ids(initial),['olanzapine','quetiapine']);
  assert.match(initial.options[0].evidence,/direta do par/);
  assert.ok(initial.notes.some(note=>note.includes('desde o início')));
  assert.deepEqual(ids(plan({context:'psychoticDepression',base:'olanzapine',stage:'severe',adequacy:''})),['sertraline']);
  assert.match(plan({context:'psychoticDepression',base:'escitalopram'}).options[0].evidence,/extrapolação/);
});
test('risk of seizures, eating disorders, uncontrolled BP and falls removes bupropion',()=>{
  for(const risk of ['seizure','eating','pressure','falls']) {
    const result=plan({risks:new Set([risk])});
    assert.ok(!ids(result).includes('bupropion'),risk);
    assert.ok(result.excluded.some(([id])=>id==='bupropion'),risk);
    assert.ok(ids(result).includes('aripiprazole'),risk);
  }
});
test('renal impairment removes lithium and checks all existing drugs first',()=>{
  const result=plan({risks:new Set(['kidney'])});
  assert.ok(!ids(result).includes('lithium'));
  assert.ok(result.excluded.some(([id])=>id==='lithium'));
  const current=plan({risks:new Set(['kidney']),ids:['lithium']});
  assert.deepEqual(ids(current),[]);
  assert.equal(current.kind,'danger');
  assert.ok(current.excluded.some(([id])=>id==='lithium'));
});
test('dementia removes antipsychotic augmentation and Lewy sensitivity is respected',()=>{
  const dementia=plan({cog:'alzheimer'});
  assert.ok(!ids(dementia).includes('aripiprazole'));
  assert.ok(!ids(dementia).includes('brexpiprazole'));
  assert.ok(ids(dementia).includes('bupropion'));
  assert.deepEqual(ids(plan({context:'psychoticDepression',cog:'lewy'})),[]);
  assert.equal(plan({context:'psychoticDepression',base:'olanzapine',cog:'lewy'}).kind,'danger');
});
test('a drug already in the regimen is never proposed again',()=>{
  assert.ok(!ids(plan({base:'bupropion'})).includes('bupropion'));
  assert.ok(!ids(plan({ids:['aripiprazole']})).includes('aripiprazole'));
  assert.ok(!ids(plan({ids:['aripiprazole']})).includes('brexpiprazole'));
  assert.deepEqual(ids(plan({ids:['mirtazapine']})),[]);
  assert.deepEqual(ids(plan({context:'psychoticDepression',ids:['olanzapine']})),[]);
});
test('residual symptoms condition the discussion without claiming MIR efficacy',()=>{
  assert.equal(ids(plan({symptoms:new Set(['fatigue'])}))[0],'bupropion');
  const insomnia=plan({symptoms:new Set(['insomnia'])});
  assert.ok(ids(insomnia).includes('mirtazapine'));
  assert.match(insomnia.options.find(option=>option.id==='mirtazapine').evidence,/incerto/);
  assert.ok(!ids(plan({base:'bupropion',symptoms:new Set(['insomnia'])})).includes('mirtazapine'));
  assert.ok(!ids(plan({symptoms:new Set(['insomnia','daytime'])})).includes('mirtazapine'));
  assert.ok(plan({symptoms:new Set(['anxiety'])}).options.find(option=>option.id==='bupropion').warnings.some(text=>text.includes('ativação')));
});
test('bipolar phase determines the proposed pairs',()=>{
  assert.deepEqual(ids(plan({context:'mania',base:'lithium',stage:'severe'})),['quetiapine','aripiprazole','risperidone']);
  assert.deepEqual(ids(plan({context:'bipolar1',base:'lithium'})),['lurasidone','lamotrigine']);
  assert.deepEqual(ids(plan({context:'bipolar1',base:'valproate'})),['lurasidone']);
  assert.deepEqual(ids(plan({context:'maintenance',base:'lithium'})),['quetiapine','aripiprazole']);
  assert.ok(!ids(plan({context:'mania',base:'lithium',stage:'severe'})).includes('lamotrigine'));
});
test('bipolar II antidepressant adjuvancy requires explicitly reviewed history',()=>{
  const input={context:'bipolar2',base:'lithium'};
  assert.deepEqual(ids(plan(input)),['bupropion']);
  assert.deepEqual(ids(plan({...input,bipolarReviewed:false})),[]);
  for(const item of ['mixed','rapid','switch']) assert.deepEqual(ids(plan({...input,bipolarHistory:new Set([item])})),[]);
  assert.deepEqual(ids(plan({...input,risks:new Set(['mania'])})),[]);
  assert.deepEqual(ids(plan({risks:new Set(['bipolar'])})),[]);
});
test('interactions consider the entire proposed regimen',()=>{
  assert.ok(!ids(plan({context:'bipolar1',base:'lithium',ids:['carbamazepine']})).includes('lurasidone'));
  const twoD6=plan({base:'fluoxetine'}).options.find(option=>option.id==='aripiprazole');
  assert.ok(twoD6.warnings.some(text=>text.includes('CYP2D6')));
  assert.deepEqual(ids(plan({ids:['tranylcypromine']})),[]);
  assert.deepEqual(ids(plan({base:'tranylcypromine'})),[]);
  const opioid=plan({context:'psychoticDepression',opioids:true}).options.find(option=>option.id==='quetiapine');
  assert.ok(opioid.warnings.some(text=>text.includes('respiratória')));
});
test('immediate risk and toxicity still block candidates, and unsupported contexts are explicit',()=>{
  assert.deepEqual(ids(plan({urgent:true})),[]);
  assert.equal(plan({urgent:true}).kind,'danger');
  assert.doesNotMatch(plan({urgent:true}).text,/del[ií]rium/i);
  for(const [context,base] of [['anxiety','sertraline'],['insomnia','trazodone'],['psychosis','clozapine'],['bpsd','risperidone']]) {
    const result=plan({context,base,cog:context==='bpsd'?'alzheimer':'preserved'});
    assert.deepEqual(ids(result),[]);
    assert.match(result.text,/não tem um par|Não há um par/);
  }
});
test('all supported paths have complete cards and real reference keys',()=>{
  let count=0;
  for(const context of Object.keys(associationContexts)) {
    for(const base of associationBaseIds(context)) {
      const result=plan({context,base,cog:context==='bpsd'?'alzheimer':'preserved',symptoms:new Set(['insomnia'])});
      for(const option of result.options) {
        count++;
        assert.notEqual(option.id,base);
        assert.ok(drugs[option.id]);
        for(const field of ['title','why','evidence','gain','risk','monitor','review']) assert.ok(option[field]?.length,context+' '+base+' '+field);
        assert.ok(option.access.label&&option.access.detail);
        assert.ok(['listed','local','restricted','unlisted'].includes(option.access.status));
        for(const ref of [...option.refs,...option.access.refs]) assert.ok(sources[ref],ref);
      }
      for(const ref of result.refs) assert.ok(sources[ref],ref);
    }
  }
  assert.ok(count>50);
});
test('every registered vulnerability is evaluated without undefined data',()=>{
  for(const risk of Object.keys(risks)) {
    const result=plan({risks:new Set([risk]),symptoms:new Set(['insomnia'])});
    assert.ok(Array.isArray(result.options));
    assert.ok(!JSON.stringify(result).includes('undefined'));
  }
});

test('SUS access belongs to the proposed new medicine and keeps indication restrictions',()=>{
  const depression=plan();
  const bupropion=depression.options.find(option=>option.id==='bupropion').access;
  assert.equal(bupropion.status,'restricted');
  assert.match(bupropion.label,/tabagismo/);
  assert.match(bupropion.detail,/não contempla.*depressão/);
  const lithium=depression.options.find(option=>option.id==='lithium').access;
  assert.equal(lithium.status,'listed');
  assert.match(lithium.label,/Básico/);
  const sertraline=plan({context:'psychoticDepression',base:'olanzapine'}).options[0].access;
  assert.equal(sertraline.status,'local');
  assert.match(sertraline.detail,/Sertralina 50 mg/);
});

test('CEAF access distinguishes bipolar I from psychotic depression',()=>{
  const bipolar=associationSusAccess('quetiapine','maintenance');
  assert.equal(bipolar.status,'restricted');
  assert.match(bipolar.label,/bipolar I/);
  assert.match(bipolar.detail,/PCDT/);
  const psychotic=associationSusAccess('quetiapine','psychoticDepression');
  assert.match(psychotic.label,/conferir indicação/);
  assert.match(psychotic.detail,/não assegura dispensação/);
  assert.match(associationSusAccess('valproate','mania').detail,/divalproato.*separadamente/);
});

test('unlisted medicines are identified without claiming nationwide unavailability',()=>{
  for(const id of ['aripiprazole','brexpiprazole','mirtazapine','lurasidone']) {
    const access=associationSusAccess(id,'unipolar');
    assert.equal(access.status,'unlisted');
    assert.match(access.detail,/RENAME 2024.*REMUME SP 2026/);
    assert.match(access.detail,/listas estaduais ou municipais/);
  }
});

test('delirium screening is removed while adverse effects and clinical combinations remain',()=>{
  assert.equal(Object.hasOwn(safety,'acute'),false);
  const scenario={condition:'depression',cognition:'preserved',subtype:'psychotic',targets:new Set(),behaviors:new Set(),risks:new Set(),safety:new Set(),sus:false};
  const result=clinicalPlan(scenario);
  assert.ok(result.combinations.some(item=>item.ids.includes('sertraline')&&item.ids.includes('olanzapine')));
  assert.doesNotMatch(JSON.stringify(result),/del[ií]rium/i);
  const crisis=clinicalPlan({...scenario,safety:new Set(['crisis'])});
  assert.equal(crisis.kind,'danger');
  assert.equal(crisis.combinations.length,0);
  assert.doesNotMatch(JSON.stringify(interactionFindings(['quetiapine','mirtazapine'])),/del[ií]rium/i);
  assert.match(drugs.imipramine.adverse,/delirium/i);
  assert.match(drugs.zopiclone.adverse,/delirium/i);
});

test('Psychiatrienet pair guidance is attached to matching association pairs in both directions',()=>{
  const addLamotrigine=associationPairGuidance('valproate','lamotrigine');
  assert.match(addLamotrigine.add.join(' '),/titular muito lentamente/);
  assert.match(addLamotrigine.monitor.join(' '),/Após 1 semana.*Dosar valproato/);
  const addValproate=associationPairGuidance('lamotrigine','valproate');
  assert.match(addValproate.adjust.join(' '),/Reduzir a lamotrigina para 50%/);
  const carbamazepineQuetiapine=associationPairGuidance('carbamazepine','quetiapine');
  assert.match(carbamazepineQuetiapine.caution.join(' '),/reduzir a concentração de quetiapina/);
  const reverse=associationPairGuidance('quetiapine','carbamazepine');
  assert.match(reverse.caution.join(' '),/quetiapina/);
  const lithiumAntipsychotic=associationPairGuidance('lithium','quetiapine');
  assert.ok(lithiumAntipsychotic.caution.some(text=>/lítio|sonolência|extrapiramidais/i.test(text)));
  assert.equal(associationPairGuidance('sertraline','aripiprazole'),null);

  const mania=plan({context:'mania',base:'lithium',stage:'severe'});
  const quetiapine=mania.options.find(option=>option.id==='quetiapine');
  assert.ok(quetiapine.pairGuidance.length);
  assert.equal(quetiapine.pairGuidance[0].title,'Carbonato de lítio + Quetiapina');
  const withCarbamazepine=associationOptionPairGuidance('lithium','quetiapine',['carbamazepine']);
  assert.equal(withCarbamazepine.length,2);
  assert.deepEqual(Array.from(withCarbamazepine,item=>item.title).sort(),['Carbamazepina + Quetiapina','Carbonato de lítio + Quetiapina']);
  const regimen=associationRegimenPairGuidance(['valproate','lamotrigine']);
  assert.equal(regimen.length,1);
  const duplicateSafe=associationRegimenPairGuidance(['lithium','lithium','quetiapine']);
  assert.equal(duplicateSafe.length,1);
});

