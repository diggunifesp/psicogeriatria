const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const site=vm.createContext();
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({
  drugs,scoreACB,interactionMedicationCatalog,searchInteractionMedications,analyzeInteractions,interactionSummary,
  DEPRESCRIBING_GUIDES,findDeprescribingGuide,generateTaperSchedule,deprescribingPlanSummary,deprescribingGuidesComplete
})`,site);

const idsOf=(result)=>Array.from(result.findings,item=>item.id);
const finding=(result,id)=>result.findings.find(item=>item.id===id);

test('Entrega 3 assets, dedicated Interações and Desprescrição tabs, and service worker v8',()=>{
  assert.match(html,/data-tab="interacoes"/);
  assert.match(html,/data-tab="desprescricao"/);
  assert.match(html,/id="interacoes"/);
  assert.match(html,/id="desprescricao"/);
  assert.match(html,/id="interaction-panel"/);
  assert.match(html,/id="deprescribing-panel"/);
  assert.match(html,/interactions-data\.js/);
  assert.match(html,/deprescribing-data\.js/);
  assert.match(html,/interactions\.js/);
  assert.match(html,/deprescribing\.js/);
  assert.match(html,/entrega3\.css/);
  assert.doesNotMatch(html,/data-trocas-mode=/);
  assert.doesNotMatch(html,/data-assoc-page-mode=/);
  assert.equal(existsSync(path.join(dist,'interactions-data.js')),true);
  assert.equal(existsSync(path.join(dist,'deprescribing-data.js')),true);
  const sw=readFileSync(path.join(dist,'sw.js'),'utf8');
  assert.match(sw,/psicogeri-v15/);
  assert.match(sw,/\.\/interactions-data\.js/);
  assert.match(sw,/\.\/deprescribing-data\.js/);
  assert.match(sw,/\.\/interactions\.js/);
  assert.match(sw,/\.\/deprescribing\.js/);
  assert.match(sw,/\.\/entrega3\.css/);
  const ui=readFileSync(path.join(dist,'interactions.js'),'utf8')+readFileSync(path.join(dist,'deprescribing.js'),'utf8');
  assert.match(ui,/Copiar resumo das interações/);
  assert.match(ui,/Copiar plano de desprescrição/);
  assert.match(ui,/Resumo copiado!/);
  assert.match(ui,/location\.hash='interacoes'/);
  assert.match(ui,/location\.hash='desprescricao'/);
  assert.match(readFileSync(path.join(dist,'scenario-state.js'),'utf8'),/Checar interações com este fármaco/);
  assert.match(readFileSync(path.join(dist,'scales.js'),'utf8'),/Ver guia de desprescrição/);
  assert.match(readFileSync(path.join(dist,'scales.js'),'utf8'),/data-open-deprescribing="anticholinergic"/);
  assert.match(readFileSync(path.join(dist,'entrega3.css'),'utf8'),/min-height:44px/);
});

test('interaction catalog covers all 69 psychotropics plus high-risk co-medications',()=>{
  assert.equal(Object.keys(api.drugs).length,69);
  const catalog=api.interactionMedicationCatalog();
  for(const id of Object.keys(api.drugs)) {
    assert.ok(catalog.some(item=>item.id===id),id);
  }
  for(const id of ['ibuprofen','naproxen','enalapril','ramipril','losartan','hydrochlorothiazide','furosemide','warfarin','apixaban','rivaroxaban','aspirin','clopidogrel','omeprazole','amiodarone','metoclopramide','tramadol','levodopa','oxybutynin']) {
    assert.ok(catalog.some(item=>item.id===id),id);
  }
  assert.ok(api.searchInteractionMedications('ibuprofeno').some(item=>item.id==='ibuprofen'));
  assert.ok(api.searchInteractionMedications('oxibutinina').some(item=>item.id==='oxybutynin'));
  assert.ok(api.searchInteractionMedications('sertralina').some(item=>item.id==='sertraline'));
});

test('pharmacodynamic additive risks detect QTc, serotonin, ACB, bleeding, hyponatremia, orthostasis, sedation and seizures',()=>{
  const qtc=api.analyzeInteractions(['citalopram','haloperidol']);
  assert.ok(idsOf(qtc).includes('pd-qtc'));
  assert.match(finding(qtc,'pd-qtc').monitor,/ECG/);
  assert.match(finding(qtc,'pd-qtc').monitor,/potássio/);

  const serotonin=api.analyzeInteractions(['sertraline','tramadol']);
  assert.ok(idsOf(serotonin).includes('pd-serotonin'));
  assert.match(finding(serotonin,'pd-serotonin').monitor,/clônus/);
  const maoi=api.analyzeInteractions(['tranylcypromine','sertraline']);
  assert.equal(finding(maoi,'pd-serotonin-maoi').severity,'critical');

  const acb=api.analyzeInteractions(['amitriptyline','oxybutynin']);
  assert.equal(acb.acb.total,api.scoreACB(['amitriptyline','oxybutynin']).total);
  assert.equal(acb.acb.total,6);
  assert.equal(acb.acb.alert,true);
  assert.ok(idsOf(acb).includes('pd-acb'));
  assert.match(finding(acb,'pd-acb').title,/ACB 6/);

  const bleeding=api.analyzeInteractions(['sertraline','ibuprofen']);
  assert.ok(idsOf(bleeding).includes('pd-bleeding'));
  assert.match(finding(bleeding,'pd-bleeding').monitor,/gastroproteção|IBP/);

  const sodium=api.analyzeInteractions(['sertraline','hydrochlorothiazide']);
  assert.ok(idsOf(sodium).includes('pd-hyponatremia'));
  assert.match(finding(sodium,'pd-hyponatremia').monitor,/1–2 semanas/);

  const ortho=api.analyzeInteractions(['quetiapine','losartan']);
  assert.ok(idsOf(ortho).includes('pd-orthostasis'));

  const sedation=api.analyzeInteractions(['clonazepam','quetiapine','trazodone']);
  assert.ok(idsOf(sedation).includes('pd-sedation'));

  const seizure=api.analyzeInteractions(['bupropion','tramadol']);
  assert.ok(idsOf(seizure).includes('pd-seizure'));
});

test('critical pharmacokinetic pairs cover lithium, lamotrigine, CYP, carbamazepine, PPI, BZD, levodopa and ChEI antagonism',()=>{
  const lithiumNsaid=api.analyzeInteractions(['lithium','ibuprofen']);
  assert.equal(finding(lithiumNsaid,'pk-lithium').severity,'critical');
  assert.ok(finding(api.analyzeInteractions(['lithium','enalapril']),'pk-lithium'));
  assert.ok(finding(api.analyzeInteractions(['lithium','losartan']),'pk-lithium'));
  assert.ok(finding(api.analyzeInteractions(['lithium','hydrochlorothiazide']),'pk-lithium'));

  const lamotrigine=api.analyzeInteractions(['valproate','lamotrigine']);
  assert.equal(finding(lamotrigine,'pk-valproate-lamotrigine').severity,'critical');
  assert.match(finding(lamotrigine,'pk-valproate-lamotrigine').detail,/Stevens-Johnson|glicuronidação/);

  const fluvox=api.analyzeInteractions(['fluvoxamine','clozapine']);
  assert.equal(finding(fluvox,'pk-fluvoxamine').severity,'critical');
  assert.ok(finding(api.analyzeInteractions(['fluvoxamine','agomelatine']),'pk-fluvoxamine'));

  const cyp=api.analyzeInteractions(['fluoxetine','risperidone']);
  assert.ok(finding(cyp,'pk-cyp2d6'));
  assert.ok(finding(api.analyzeInteractions(['paroxetine','aripiprazole']),'pk-cyp2d6'));
  assert.ok(finding(api.analyzeInteractions(['bupropion','nortriptyline']),'pk-cyp2d6'));

  const carb=api.analyzeInteractions(['carbamazepine','quetiapine']);
  assert.ok(finding(carb,'pk-carbamazepine'));
  assert.match(finding(carb,'pk-carbamazepine').detail,/CYP3A4/);

  const ppi=api.analyzeInteractions(['escitalopram','omeprazole']);
  assert.ok(finding(ppi,'pk-citalopram-omeprazole'));
  assert.match(finding(ppi,'pk-citalopram-omeprazole').monitor,/pantoprazol/);

  const bzdOpioid=api.analyzeInteractions(['clonazepam','tramadol']);
  assert.equal(finding(bzdOpioid,'pk-bzd-opioid').severity,'critical');
  const bzdGaba=api.analyzeInteractions(['lorazepam','pregabalin']);
  assert.equal(finding(bzdGaba,'pk-bzd-gabapentinoid').severity,'critical');

  const pd=api.analyzeInteractions(['haloperidol','levodopa']);
  assert.equal(finding(pd,'pk-antipsychotic-levodopa').severity,'critical');
  const preferred=api.analyzeInteractions(['quetiapine','levodopa']);
  assert.equal(finding(preferred,'pk-antipsychotic-levodopa').severity,'moderate');

  const chei=api.analyzeInteractions(['oxybutynin','donepezil']);
  assert.ok(finding(chei,'pk-anticholinergic-chei'));
  assert.match(finding(chei,'pk-anticholinergic-chei').detail,/benefício cognitivo/);
});

test('interaction summary is copyable and requires two or more drugs for pair analysis',()=>{
  const incomplete=api.analyzeInteractions(['sertraline']);
  assert.equal(incomplete.ready,false);
  const summary=api.interactionSummary(['lithium','ibuprofen','sertraline']);
  assert.match(summary,/Verificador de interações/);
  assert.match(summary,/Carbonato de lítio|Lítio/);
  assert.match(summary,/Ibuprofeno/);
  assert.match(summary,/Crítica \/ Evitar/);
  assert.match(summary,/Escore ACB combinado/);
  assert.match(summary,/Aviso: ferramenta de apoio/);
});

test('deprescribing guides are complete, taper simulator is illustrative and plan summaries are copyable',()=>{
  assert.equal(api.DEPRESCRIBING_GUIDES.length,5);
  assert.equal(api.deprescribingGuidesComplete(),true);
  assert.deepEqual(Array.from(api.DEPRESCRIBING_GUIDES,guide=>guide.id),['bzd','antipsychotic','antidepressant','anticholinergic','mood']);
  for(const guide of api.DEPRESCRIBING_GUIDES) {
    assert.ok(guide.consider.length>=3,guide.id);
    assert.ok(guide.taper.length>=4,guide.id);
    assert.ok(guide.withdrawalVsRelapse.length>=3,guide.id);
    assert.ok(guide.monitor.length>=3,guide.id);
    const summary=api.deprescribingPlanSummary({guideId:guide.id,drugId:guide.drugs[0].id,startDose:guide.drugs[0].typical});
    assert.match(summary,/Plano de desprescrição gradual/);
    assert.match(summary,/Quando considerar desprescrição/);
    assert.match(summary,/Esquema prático de redução/);
    assert.match(summary,/Retirada vs recaída/);
    assert.match(summary,/Monitoramento e sinais de alerta/);
    assert.match(summary,/individualizado/);
  }
  const bzd=api.generateTaperSchedule({guideId:'bzd',drugId:'clonazepam',startDose:2});
  assert.equal(bzd.ok,true);
  assert.equal(bzd.steps[0].percent,100);
  assert.equal(bzd.steps.at(-1).percent,0);
  assert.ok(bzd.steps.some(step=>step.percent===12.5));
  assert.match(bzd.warning,/individualizado/);
  const antipsychotic=api.generateTaperSchedule({guideId:'antipsychotic',drugId:'risperidone',startDose:1});
  assert.deepEqual(Array.from(antipsychotic.steps,step=>step.percent),[100,75,50,25,0]);
  const fluoxetine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'fluoxetine',startDose:20});
  assert.deepEqual(Array.from(fluoxetine.steps,step=>step.percent),[100,50,0]);
  const paroxetine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'paroxetine',startDose:20});
  assert.ok(paroxetine.highRisk);
  assert.ok(paroxetine.steps.some(step=>step.percent===12.5));
  const antidepressant=api.findDeprescribingGuide('antidepressant');
  for(const id of ['duloxetine','mirtazapine','citalopram','bupropion','trazodone','agomelatine']) {
    assert.ok(antidepressant.drugs.some(drug=>drug.id===id),id);
  }
  const duloxetine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'duloxetine',startDose:60});
  assert.deepEqual(Array.from(duloxetine.steps,step=>step.dose),[60,30,0]);
  assert.equal(duloxetine.highRisk,true);
  assert.match(duloxetine.note,/60 mg\/dia.*30 mg\/dia/);
  const agomelatine=api.generateTaperSchedule({guideId:'antidepressant',drugId:'agomelatine',startDose:25});
  assert.equal(agomelatine.direct,true);
  assert.deepEqual(Array.from(agomelatine.steps,step=>step.dose),[25,0]);
  assert.equal(agomelatine.steps.length,2);
  assert.match(agomelatine.steps[1].weekLabel,/Suspensão direta/);
  assert.match(api.deprescribingPlanSummary({guideId:'antidepressant',drugId:'agomelatine',startDose:25}),/Suspensão direta: suspensão/);
  const invalid=api.generateTaperSchedule({guideId:'bzd',drugId:'clonazepam',startDose:0});
  assert.equal(invalid.ok,false);
});
