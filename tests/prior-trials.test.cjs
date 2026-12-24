const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const app=readFileSync(path.join(dist,'app.js'),'utf8');
const css=readFileSync(path.join(dist,'style.css'),'utf8');
const site=vm.createContext({URLSearchParams,URL});
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({
  drugs,clinicalPlan,emptyScenarioState,cloneScenarioState,serializeScenarioState,parseScenarioSearch,
  scenarioShareUrl,buildClinicalSummary,hasActiveScenario,normalizePriorTrials
})`,site);

function scenario(overrides={}) {
  return {
    condition:'depression',
    cognition:'preserved',
    subtype:'episode',
    targets:new Set(),
    behaviors:new Set(),
    risks:new Set(),
    safety:new Set(),
    sus:false,
    cognitiveReview:'',
    antiAmyloid:{},
    priorTrials:new Set(),
    ...overrides,
  };
}

const ids=plan=>Array.from(plan.options,item=>item.id);
const rescueIds=plan=>Array.from(plan.rescue??[],item=>item.id);
const NEVER=['alprazolam','bromazepam','clobazam','diazepam','flurazepam','lorazepam','midazolam','zopiclone','paroxetine','clomipramine','imipramine','chlorpromazine','levomepromazine'];

test('Cenário keeps Uso prévio collapsed, without a reason toggle, and Limpar cenário resets the list',()=>{
  const cenario=html.slice(html.indexOf('<section id="cenario"'),html.indexOf('<section id="medicamentos"'));
  assert.match(cenario,/id="prior-trials"/);
  assert.match(cenario,/Uso prévio/);
  assert.doesNotMatch(cenario,/Tentativas prévias/);
  assert.match(cenario,/id="prior-trial-search"/);
  assert.match(cenario,/Buscar medicamento de uso prévio/);
  assert.doesNotMatch(cenario,/Sem resposta/);
  assert.doesNotMatch(cenario,/Intolerância/);
  assert.match(html,/prior-trials\.js/);
  assert.match(app,/priorTrials/);
  assert.match(app,/state=emptyScenario\(\)/);
  assert.match(css,/\.prior-trials\{/);
  assert.match(readFileSync(path.join(dist,'sw.js'),'utf8'),/psicogeri-v15/);
  assert.match(readFileSync(path.join(dist,'sw.js'),'utf8'),/\.\/prior-trials\.js/);
  const empty=api.emptyScenarioState();
  assert.equal(empty.priorTrials.size,0);
  const cloned=api.cloneScenarioState(scenario({priorTrials:new Set(['sertraline','duloxetine'])}));
  assert.deepEqual([...cloned.priorTrials].sort(),['duloxetine','sertraline']);
  cloned.priorTrials.add('fluoxetine');
  assert.equal(scenario({priorTrials:new Set(['sertraline'])}).priorTrials.has('fluoxetine'),false);
});

test('prior trials are excluded from clinicalPlan options and named in the summary note',()=>{
  const baseline=api.clinicalPlan(scenario());
  assert.ok(ids(baseline).includes('sertraline'));
  assert.ok(ids(baseline).includes('duloxetine'));
  const plan=api.clinicalPlan(scenario({priorTrials:new Set(['sertraline','duloxetine'])}));
  assert.equal(ids(plan).includes('sertraline'),false);
  assert.equal(ids(plan).includes('duloxetine'),false);
  assert.match(plan.priorNote,/Excluídos por uso prévio: Duloxetina, Sertralina/);
  assert.ok(ids(plan).includes('escitalopram'));
});

test('two prior SSRIs trigger a class-switch note and rank other mechanisms first',()=>{
  const plan=api.clinicalPlan(scenario({priorTrials:new Set(['sertraline','escitalopram'])}));
  assert.equal(ids(plan).includes('sertraline'),false);
  assert.equal(ids(plan).includes('escitalopram'),false);
  assert.ok(plan.notes.some(note=>/priorizar troca de classe\/mecanismo/.test(note)));
  assert.ok(ids(plan).includes('fluoxetine'));
  const fluoxetine=plan.options.find(item=>item.id==='fluoxetine');
  const nonSsri=plan.options.find(item=>!['sertraline','escitalopram','fluoxetine','citalopram','fluvoxamine','paroxetine'].includes(item.id));
  assert.ok(fluoxetine);
  assert.ok(nonSsri);
  assert.ok(plan.options.indexOf(nonSsri)<plan.options.indexOf(fluoxetine));
});

test('depression unlocks rescue alternatives after prior antidepressants and MAOI only after three trials',()=>{
  const one=api.clinicalPlan(scenario({priorTrials:new Set(['sertraline'])}));
  assert.ok(rescueIds(one).includes('desvenlafaxine'));
  assert.ok(rescueIds(one).includes('agomelatine'));
  assert.ok(rescueIds(one).includes('vilazodone'));
  assert.equal(rescueIds(one).includes('tranylcypromine'),false);
  assert.equal(one.augmentationHint,null);

  const two=api.clinicalPlan(scenario({priorTrials:new Set(['sertraline','escitalopram'])}));
  assert.ok(rescueIds(two).includes('fluvoxamine'));
  assert.equal(rescueIds(two).includes('tranylcypromine'),false);
  assert.equal(two.augmentationHint,null);

  const three=api.clinicalPlan(scenario({priorTrials:new Set(['sertraline','escitalopram','duloxetine'])}));
  assert.ok(rescueIds(three).includes('desvenlafaxine'));
  assert.ok(rescueIds(three).includes('agomelatine'));
  assert.ok(rescueIds(three).includes('vilazodone'));
  assert.ok(rescueIds(three).includes('fluvoxamine'));
  assert.ok(rescueIds(three).includes('tranylcypromine'));
  assert.match(three.rescue.find(item=>item.id==='tranylcypromine').reason,/washout|tiramina|serotoninérgica/i);
  assert.ok(three.augmentationHint);
  assert.match(three.augmentationHint.text,/Associações/);
  assert.match(three.augmentationHint.text,/escetamina/i);
  for(const item of three.rescue) {
    assert.ok(item.badge);
    assert.equal(ids(three).includes(item.id),false);
  }
});

test('anxiety and bipolar unlock their own rescue lists after prior trials',()=>{
  const anxiety=api.clinicalPlan(scenario({condition:'anxiety',subtype:'gad',priorTrials:new Set(['sertraline','escitalopram'])}));
  assert.equal(ids(anxiety).includes('sertraline'),false);
  for(const id of ['desvenlafaxine','vilazodone','agomelatine','fluvoxamine']) {
    assert.ok(rescueIds(anxiety).includes(id),id);
  }
  assert.equal(rescueIds(anxiety).includes('tranylcypromine'),false);

  const bipolar=api.clinicalPlan(scenario({condition:'bipolar',subtype:'mania',priorTrials:new Set(['lithium','valproate'])}));
  assert.equal(ids(bipolar).includes('lithium'),false);
  assert.equal(ids(bipolar).includes('valproate'),false);
  for(const id of ['oxcarbazepine','olanzapine','paliperidone','amisulpride','ziprasidone']) {
    assert.ok(rescueIds(bipolar).includes(id),id);
  }
});

test('safety guardrails still block rescue drugs and never unlock Beers or high-risk agents',()=>{
  const liver=api.clinicalPlan(scenario({risks:new Set(['liver']),priorTrials:new Set(['sertraline','escitalopram','duloxetine'])}));
  assert.equal(rescueIds(liver).includes('agomelatine'),false);
  const qt=api.clinicalPlan(scenario({condition:'bipolar',subtype:'mania',risks:new Set(['qt']),priorTrials:new Set(['lithium','quetiapine'])}));
  assert.equal(rescueIds(qt).includes('ziprasidone'),false);
  const lewy=api.clinicalPlan(scenario({condition:'bipolar',subtype:'mania',cognition:'lewy',priorTrials:new Set(['lithium','quetiapine'])}));
  for(const id of ['olanzapine','paliperidone','amisulpride','ziprasidone']) {
    assert.equal(rescueIds(lewy).includes(id),false,id);
  }

  for(const condition of [
    scenario({priorTrials:new Set(['sertraline','escitalopram','duloxetine','mirtazapine'])}),
    scenario({condition:'anxiety',subtype:'gad',priorTrials:new Set(['sertraline','duloxetine'])}),
    scenario({condition:'bpsd',cognition:'alzheimer',subtype:'agitation',safety:new Set(['reviewed','persistent','severe','refractory']),priorTrials:new Set(['risperidone','quetiapine','citalopram'])}),
    scenario({condition:'sleep',subtype:'insomniaOnset',safety:new Set(['refractory']),priorTrials:new Set(['trazodone','mirtazapine','lemborexant'])}),
  ]) {
    const plan=api.clinicalPlan(condition);
    const listed=[...ids(plan),...rescueIds(plan)];
    for(const id of NEVER) assert.equal(listed.includes(id),false,`${condition.condition}:${id}`);
  }
});

test('BPSD and sleep stay conservative and recommend reassessment when options are exhausted',()=>{
  const bpsd=api.clinicalPlan(scenario({
    condition:'bpsd',cognition:'alzheimer',subtype:'agitation',
    safety:new Set(['reviewed','persistent','severe','refractory']),
    priorTrials:new Set(['risperidone','quetiapine','citalopram','sertraline','trazodone','brexpiprazole','aripiprazole','olanzapine','haloperidol']),
  }));
  assert.equal(rescueIds(bpsd).length,0);
  if(!ids(bpsd).length) {
    assert.ok(bpsd.notes.some(note=>/causas não farmacológicas|revisão especializada/.test(note)));
  }
  const sleep=api.clinicalPlan(scenario({
    condition:'sleep',subtype:'insomniaOnset',
    priorTrials:new Set(['trazodone','mirtazapine']),
  }));
  assert.equal(rescueIds(sleep).length,0);
  assert.equal(ids(sleep).includes('trazodone'),false);
});

test('URL serialization, clinical summary and empty state round-trip prior trials',()=>{
  const original=scenario({priorTrials:new Set(['duloxetine','sertraline'])});
  const serialized=api.serializeScenarioState(original,{tab:'cenario'});
  assert.match(serialized.search,/tried=duloxetine%2Csertraline|tried=duloxetine,sertraline/);
  const restored=api.parseScenarioSearch(serialized.search);
  assert.deepEqual([...restored.state.priorTrials].sort(),['duloxetine','sertraline']);
  const url=api.scenarioShareUrl({origin:'https://psicogeri.com.br',pathname:'/',state:original,tab:'cenario'});
  const again=api.parseScenarioSearch(new URL(url).search);
  assert.deepEqual([...again.state.priorTrials].sort(),['duloxetine','sertraline']);
  assert.equal(api.hasActiveScenario(api.parseScenarioSearch('tried=sertraline').state),true);
  assert.equal(api.parseScenarioSearch('tried=naoexiste,sertraline').state.priorTrials.has('naoexiste'),false);
  const summary=api.buildClinicalSummary(original);
  assert.match(summary,/Uso prévio: Duloxetina, Sertralina/);
  assert.doesNotMatch(summary,/Tentativas prévias:/);
  assert.match(summary,/Excluídos por uso prévio: Duloxetina, Sertralina|Desvenlafaxina/);
  const cleared=api.emptyScenarioState();
  assert.equal(cleared.priorTrials.size,0);
  assert.equal(api.serializeScenarioState(cleared).search,'');
  assert.equal(api.hasActiveScenario(cleared),false);
});
