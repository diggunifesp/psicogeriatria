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
  drugs,dysphagiaProfiles,dysphagiaFriendly,dysphagiaFriendlyIds,dysphagiaHasDoNotCrush,dysphagiaSheetHTML,dysphagiaProfile,
  practicalMonitoringPlan,practicalMonitoringCopy,practicalMonitoringHTML,drugHighSeverityHTML,
  acuteAlertProtocols,acuteAlertById,acuteAlertCopy,acuteAlertsComplete,ACUTE_ALERT_DISCLAIMER
})`,site);

const ids=Object.keys(api.drugs);

test('upgrade assets, dysphagia filter chip, acute reference and cache v8 stay aligned with the eight-tab shell',()=>{
  assert.match(html,/data-tab="cenario"/);
  assert.equal([...html.matchAll(/data-tab="/g)].length,8);
  assert.doesNotMatch(html,/data-tab="alertas"/);
  assert.match(html,/id="drug-dysphagia"/);
  assert.match(html,/Alternativa para disfagia/);
  assert.match(html,/id="acute-alerts-dialog"/);
  assert.match(html,/data-open-acute-alerts/);
  assert.match(html,/id="acute-alerts-title"[^>]*>Alertas graves \/ Condutas agudas</);
  assert.doesNotMatch(html,/acute-alert-banner/);
  assert.doesNotMatch(html,/alert-trigger/);
  assert.doesNotMatch(html,/Abrir condutas agudas/);
  assert.match(html,/clinical-upgrade\.css/);
  assert.match(html,/dysphagia\.js/);
  assert.match(html,/practical-monitoring\.js/);
  assert.match(html,/acute-alerts-data\.js/);
  assert.match(html,/acute-alerts\.js/);
  for(const file of ['dysphagia.js','practical-monitoring.js','acute-alerts-data.js','acute-alerts.js','clinical-upgrade.css']) {
    assert.equal(existsSync(path.join(dist,file)),true,file);
  }
  const sw=readFileSync(path.join(dist,'sw.js'),'utf8');
  assert.match(sw,/psicogeri-v13/);
  assert.match(sw,/\.\/dysphagia\.js/);
  assert.match(sw,/\.\/practical-monitoring\.js/);
  assert.match(sw,/\.\/acute-alerts-data\.js/);
  assert.match(sw,/\.\/acute-alerts\.js/);
  assert.match(sw,/\.\/clinical-upgrade\.css/);
  const cenario=html.slice(html.indexOf('<section id="cenario"'),html.indexOf('<section id="medicamentos"'));
  const interacoes=html.slice(html.indexOf('<section id="interacoes"'),html.indexOf('<section id="escalas"'));
  assert.match(cenario,/class="button outline"[^>]*data-open-acute-alerts[^>]*>Condutas agudas</);
  assert.match(interacoes,/class="button outline"[^>]*data-open-acute-alerts[^>]*>Condutas agudas</);
  assert.match(html,/nav-drawer-footer/);
  assert.match(html,/nav-drawer-footer[\s\S]*class="button outline"[^>]*data-open-acute-alerts[^>]*>Condutas agudas</);
  const css=readFileSync(path.join(dist,'clinical-upgrade.css'),'utf8');
  assert.doesNotMatch(css,/acute-alert-banner/);
  assert.doesNotMatch(css,/alert-trigger/);
});

test('all 69 drugs have a dysphagia profile and the filter keeps only drops, solution, ODT, dispersible, SL or patch',()=>{
  assert.equal(ids.length,69);
  assert.deepEqual(Object.keys(api.dysphagiaProfiles).sort(),ids.slice().sort());
  const friendly=Array.from(api.dysphagiaFriendlyIds());
  assert.ok(friendly.length>=15);
  for(const id of ids) {
    const markup=api.dysphagiaSheetHTML(id);
    assert.match(markup,/Apresentações e disfagia/);
    assert.doesNotMatch(markup,/undefined|NaN/);
    assert.equal(api.dysphagiaFriendly(id),friendly.includes(id));
  }
  for(const id of ['escitalopram','fluoxetine','haloperidol','risperidone','chlorpromazine','levomepromazine','clonazepam','valproate','carbamazepine','memantine','rivastigmine','mirtazapine','olanzapine','aripiprazole','donepezil','zolpidem','quetiapine','oxcarbazepine','pregabalin','bromazepam']) {
    assert.equal(api.dysphagiaFriendly(id),true,id);
  }
  assert.equal(api.dysphagiaFriendly('rivastigmine'),true);
  assert.match(api.dysphagiaSheetHTML('rivastigmine'),/Adesivo transdérmico/);
  assert.equal(api.dysphagiaFriendly('sertraline'),false);
  assert.equal(api.dysphagiaFriendly('citalopram'),false);
  assert.equal(api.dysphagiaFriendly('paroxetine'),false);
  assert.match(api.dysphagiaSheetHTML('sertraline'),/Não há gotas/);
  assert.match(api.dysphagiaSheetHTML('citalopram'),/Não há gotas/);
  assert.match(api.dysphagiaSheetHTML('paroxetine'),/Não há gotas/);
});

test('do-not-crush flags cover XR, enteric and prolonged-release formulations named for older adults',()=>{
  for(const id of ['venlafaxine','desvenlafaxine','duloxetine','bupropion','valproate','quetiapine','trazodone','lithium']) {
    assert.equal(api.dysphagiaHasDoNotCrush(id),true,id);
    assert.match(api.dysphagiaSheetHTML(id),/Não partir \/ não macerar|não deve ser partid|não devem ser partid|NÃO deve|não deve ser partida|não devem ser partidas|não deve ser partida, mastigada|não devem ser partidos/i);
  }
  assert.match(api.dysphagiaSheetHTML('venlafaxine'),/XR/);
  assert.match(api.dysphagiaSheetHTML('duloxetine'),/gastrorresistente|entérico/);
  assert.match(api.dysphagiaSheetHTML('bupropion'),/XL/);
  assert.match(api.dysphagiaSheetHTML('lithium'),/CR/);
  assert.match(api.dysphagiaSheetHTML('quetiapine'),/XR/);
  assert.match(api.dysphagiaSheetHTML('trazodone'),/retard|prolongada/);
  assert.match(api.dysphagiaSheetHTML('valproate'),/ER|prolongada/);
});

test('practical monitoring maps class timing and copy builders stay paste-ready in Portuguese',()=>{
  for(const id of ids) {
    const plan=api.practicalMonitoringPlan(id);
    assert.ok(plan,id);
    assert.ok(plan.basal.length,id);
    assert.ok(plan.followup.length,id);
    const copy=api.practicalMonitoringCopy(id);
    assert.match(copy,/Plano de monitoramento/);
    assert.match(copy,/Basal:/);
    assert.match(copy,/Seguimento:/);
    assert.doesNotMatch(copy,/undefined|NaN/);
    const markup=api.practicalMonitoringHTML(id);
    assert.match(markup,/Monitoramento prático \(exames e ECG\)/);
    assert.match(markup,/Copiar plano de monitoramento/);
    assert.match(markup,/data-copy-monitoring=/);
  }
  const sertraline=api.practicalMonitoringCopy('sertraline');
  assert.match(sertraline,/Na⁺/);
  assert.match(sertraline,/1–2 semanas/);
  const venlafaxine=api.practicalMonitoringCopy('venlafaxine');
  assert.match(venlafaxine,/PA/);
  const citalopram=api.practicalMonitoringCopy('citalopram');
  assert.match(citalopram,/QTc|ECG/);
  const lithium=api.practicalMonitoringCopy('lithium');
  assert.match(lithium,/TFGe/);
  assert.match(lithium,/5–7 dias/);
  assert.match(lithium,/12 h/);
  assert.match(lithium,/3–6 meses/);
  const quetiapine=api.practicalMonitoringCopy('quetiapine');
  assert.match(quetiapine,/3 meses/);
  assert.match(quetiapine,/HbA1c|glicemia/);
  const clozapine=api.practicalMonitoringCopy('clozapine');
  assert.match(clozapine,/neutrófilos|Hemograma/);
  assert.match(clozapine,/miocardite/);
  assert.match(clozapine,/constipação/);
  const haloperidol=api.practicalMonitoringCopy('haloperidol');
  assert.match(haloperidol,/ECG\/QTc/);
  assert.match(haloperidol,/discinesia tardia|extrapiramidais/);
  const valproate=api.practicalMonitoringCopy('valproate');
  assert.match(valproate,/plaquetas/);
  assert.match(valproate,/TGO\/TGP/);
  const carbamazepine=api.practicalMonitoringCopy('carbamazepine');
  assert.match(carbamazepine,/Na⁺/);
  const amitriptyline=api.practicalMonitoringCopy('amitriptyline');
  assert.match(amitriptyline,/ECG basal/);
  assert.match(amitriptyline,/ortost/);
  const donepezil=api.practicalMonitoringCopy('donepezil');
  assert.match(donepezil,/FC/);
  assert.match(donepezil,/ECG/);
  assert.match(api.drugHighSeverityHTML('lithium'),/Alerta grave/);
  assert.match(api.drugHighSeverityHTML('clozapine'),/neutrófilos|hematológica/);
});

test('six acute severe-situation protocols include suspicion, immediate action, avoidance and copy summaries',()=>{
  assert.equal(api.acuteAlertProtocols.length,6);
  assert.equal(api.acuteAlertsComplete(),true);
  const expected=[
    ['agitation-delirium',/Lewy|Parkinson/,/ambient/i],
    ['lithium-toxicity',/ataxia|disartria/,/hemodiálise/],
    ['serotonin-syndrome',/Hunter/,/ciproeptadina/],
    ['nms',/cano de chumbo/,/dantroleno|bromocriptina/],
    ['hyponatremia',/desmielinização osmótica/,/Na⁺/],
    ['qtc-torsades',/500 ms/,/magnésio/i],
  ];
  for(const [id,suspect,action] of expected) {
    const card=api.acuteAlertById(id);
    assert.ok(card,id);
    assert.ok(card.suspect.length && card.actions.length && card.avoid.length,id);
    const blob=[...card.suspect,...card.actions,...card.avoid].join(' ');
    assert.match(blob,suspect);
    assert.match(blob,action);
    const copy=api.acuteAlertCopy(id);
    assert.match(copy,/Quando suspeitar:/);
    assert.match(copy,/Conduta imediata:/);
    assert.match(copy,/O que evitar:/);
    assert.match(copy,new RegExp(card.title.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  }
  assert.match(api.acuteAlertCopy('agitation-delirium'),/corpos de Lewy|Lewy/);
  assert.match(api.ACUTE_ALERT_DISCLAIMER,/SAMU 192/);
});
