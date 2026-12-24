const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const workflows=readFileSync(path.join(dist,'workflows.js'),'utf8');
const switchGuide=readFileSync(path.join(dist,'switch-guide.js'),'utf8');
const deprescribing=readFileSync(path.join(dist,'deprescribing.js'),'utf8');
const associations=readFileSync(path.join(dist,'associations.js'),'utf8');
const site=vm.createContext();
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({
  switchGuidePlan,switchGuideCatalog,switchGuideModeFallback,switchGuideModeForDrug,
  DEPRESCRIBING_GUIDES,findDeprescribingGuide,generateTaperSchedule,
  associationPlan,associationPairGuidance,associationRegimenPairGuidance
})`,site);

const trocas=html.slice(html.indexOf('<section id="trocas"'),html.indexOf('<section id="desprescricao"'));

test('Trocas is limited to switching antidepressants and antipsychotics',()=>{
  assert.match(trocas,/TROCAS DE MEDICAÇÃO/);
  assert.match(trocas,/Consulte orientações do Psychiatrienet para troca entre antidepressivos e entre antipsicóticos orais\./);
  assert.match(trocas,/Escolha o medicamento atual e o de destino\./);
  assert.match(trocas,/data-switch-mode="antidepressant"/);
  assert.match(trocas,/data-switch-mode="antipsychotic"/);
  assert.equal((trocas.match(/data-switch-mode=/g)||[]).length,2);
  assert.doesNotMatch(trocas,/data-switch-mode="mood"/);
  assert.doesNotMatch(trocas,/Combinar Estabilizadores de Humor/);
  assert.doesNotMatch(trocas,/data-switch-operation/);
  assert.doesNotMatch(trocas,/>Suspender</);
  assert.doesNotMatch(trocas,/>Trocar</);
  assert.match(trocas,/Quer apenas suspender um psicofármaco\?/);
  assert.match(trocas,/Ir para Desprescrição →/);
  assert.match(trocas,/data-switch-deprescribing/);
  assert.doesNotMatch(switchGuide,/moodCombinationReview/);
  assert.match(workflows,/function setSwitchMode/);
  assert.match(workflows,/switchGuideModeFallback/);
  assert.match(workflows,/openSwitchDeprescribing/);
  assert.match(deprescribing,/function openDeprescribingGuide\(guideId='bzd', drugId=''\)/);
  assert.doesNotMatch(workflows,/data-switch-operation/);
  assert.doesNotMatch(workflows,/switch-operations/);
});

test('legacy mood or stop state falls back without throwing',()=>{
  assert.equal(api.switchGuideModeFallback('mood'),'antidepressant');
  assert.equal(api.switchGuideModeFallback('mood','risperidone'),'antipsychotic');
  assert.equal(api.switchGuidePlan('mood','stop','lithium',null),null);
  assert.equal(api.switchGuidePlan('antidepressant','stop','duloxetine',null),null);
  assert.equal(api.switchGuidePlan(undefined,undefined,undefined,undefined),null);
  assert.doesNotThrow(()=>api.switchGuidePlan('mood','switch','gabapentin','topiramate'));
  assert.equal(api.switchGuideModeForDrug('gabapentin'),undefined);
  assert.deepEqual(Object.keys(api.switchGuideCatalog),['antidepressant','antipsychotic']);
});

test('Desprescrição includes the former Psychiatrienet antidepressant stop list',()=>{
  const guide=api.findDeprescribingGuide('antidepressant');
  const byId=Object.fromEntries(guide.drugs.map(drug=>[drug.id,drug]));
  assert.deepEqual(Array.from(byId.duloxetine.steps),[60,30,0]);
  assert.equal(byId.duloxetine.typical,60);
  assert.equal(byId.duloxetine.highRisk,true);
  assert.match(byId.duloxetine.note,/60 mg\/dia, reduz para 30 mg\/dia/);
  assert.deepEqual(Array.from(byId.mirtazapine.steps),[30,22.5,15,7.5,0]);
  assert.deepEqual(Array.from(byId.citalopram.steps),[20,15,10,5,0]);
  assert.deepEqual(Array.from(byId.bupropion.steps),[150,0]);
  assert.deepEqual(Array.from(byId.trazodone.steps),[100,75,50,25,0]);
  assert.deepEqual(Array.from(byId.agomelatine.steps),[25,0]);
  assert.equal(byId.agomelatine.lowRisk,true);
  assert.equal(byId.agomelatine.directDiscontinue,true);
  assert.match(byId.agomelatine.note,/sem desmame obrigatório/);
  assert.match(guide.taper.join(' '),/60 mg\/dia é reduzir para 30 mg\/dia/);
  assert.match(guide.summary,/agomelatina pode ser interrompida sem desmame obrigatório/);

  const mirtazapine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'mirtazapine',startDose:30});
  assert.deepEqual(Array.from(mirtazapine.steps,step=>step.dose),[30,22.5,15,7.5,0]);
  const citalopram=api.generateTaperSchedule({guideId:'antidepressant',drugId:'citalopram',startDose:20});
  assert.deepEqual(Array.from(citalopram.steps,step=>step.dose),[20,15,10,5,0]);
  const trazodone=api.generateTaperSchedule({guideId:'antidepressant',drugId:'trazodone',startDose:100});
  assert.deepEqual(Array.from(trazodone.steps,step=>step.dose),[100,75,50,25,0]);
  const bupropion=api.generateTaperSchedule({guideId:'antidepressant',drugId:'bupropion',startDose:150});
  assert.deepEqual(Array.from(bupropion.steps,step=>step.dose),[150,0]);
  const bupropionHigh=api.generateTaperSchedule({guideId:'antidepressant',drugId:'bupropion',startDose:300});
  assert.deepEqual(Array.from(bupropionHigh.steps,step=>step.dose),[300,150,0]);
  const agomelatine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'agomelatine',startDose:25});
  assert.equal(agomelatine.direct,true);
  assert.equal(agomelatine.steps.length,2);
  assert.deepEqual(Array.from(agomelatine.steps,step=>step.doseLabel),['25 mg','suspensão']);
  assert.doesNotMatch(agomelatine.steps.map(step=>step.weekLabel).join(' '),/Semanas/);
});

test('Associações surfaces Psychiatrienet pair adjustments without a full matrix',()=>{
  assert.match(associations,/Ajuste e monitoramento|associationPairGuidance/);
  assert.match(readFileSync(path.join(dist,'workflows.js'),'utf8'),/Ajuste e monitoramento do par · Psychiatrienet/);
  const valproateLamotrigine=api.associationPairGuidance('valproate','lamotrigine');
  assert.ok(valproateLamotrigine);
  assert.match(valproateLamotrigine.caution.join(' '),/glicuronidação|rash/);
  const lithiumRisperidone=api.associationPairGuidance('risperidone','lithium');
  assert.ok(lithiumRisperidone.caution.length);
  const carbamazepineAripiprazole=api.associationPairGuidance('carbamazepine','aripiprazole');
  assert.match(carbamazepineAripiprazole.caution.join(' '),/CYP3A4/);
  const plan=api.associationPlan({
    context:'maintenance',base:'lithium',stage:'partial',cog:'preserved',
    adequacy:'',weeks:'',trials:'',ids:[],symptoms:new Set(),risks:new Set(),
    bipolarHistory:new Set(),bipolarReviewed:true,opioids:false,urgent:false,
  });
  assert.ok(plan.options.some(option=>option.pairGuidance?.length));
  const current=api.associationPlan({
    context:'mania',base:'valproate',stage:'severe',cog:'preserved',
    adequacy:'',weeks:'',trials:'',ids:['carbamazepine'],symptoms:new Set(),risks:new Set(),
    bipolarHistory:new Set(),bipolarReviewed:true,opioids:false,urgent:false,
  });
  assert.equal(current.regimenPairGuidance.length,1);
  assert.match(current.regimenPairGuidance[0].title,/Valproato|Carbamazepina/);
  assert.equal(api.associationRegimenPairGuidance(['sertraline','bupropion']).length,0);
});
