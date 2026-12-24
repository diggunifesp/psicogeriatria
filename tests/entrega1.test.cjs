const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const site=vm.createContext({URLSearchParams,URL});
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({
  drugs,conditions,cognition,targets,risks,safety,bpsdClusters,
  serializeScenarioState,parseScenarioSearch,scenarioShareUrl,cloneScenarioState,
  hasActiveScenario,buildClinicalSummary,drugScenarioAlerts,scenarioContextParts,
  associationContextsForDrug,preferredAssociationContext,switchSupported,
  patientContextBannerHTML,drugQuickActionsHTML,CLINICAL_SUMMARY_DISCLAIMER,
  clinicalPlan,medicationExclusions
})`,site);

function scenario(overrides={}) {
  return {
    condition:'depression',
    cognition:'preserved',
    subtype:'episode',
    targets:new Set(['insomnia','appetite']),
    behaviors:new Set(),
    risks:new Set(['falls','qt']),
    safety:new Set(),
    sus:true,
    cognitiveReview:'',
    antiAmyloid:{},
    ...overrides,
  };
}

function pngSize(file) {
  const data=readFileSync(file);
  assert.equal(data.subarray(0,8).toString('binary'),'\x89PNG\r\n\x1a\n');
  return {width:data.readUInt32BE(16),height:data.readUInt32BE(20)};
}

test('URL state round-trips the active scenario and optional drug',()=>{
  const original=scenario({
    condition:'bpsd',
    cognition:'alzheimer',
    subtype:'agitation',
    targets:new Set(['insomnia']),
    behaviors:new Set(['psychosis']),
    risks:new Set(['falls','kidney']),
    safety:new Set(['reviewed','persistent']),
    sus:false,
  });
  const serialized=api.serializeScenarioState(original,{drug:'quetiapine',tab:'medicamentos'});
  assert.match(serialized.search,/quadro=bpsd/);
  assert.match(serialized.search,/cognicao=alzheimer/);
  assert.match(serialized.search,/apresentacao=agitation/);
  assert.match(serialized.search,/medicamento=quetiapine/);
  assert.equal(serialized.hash,'medicamentos');
  const restored=api.parseScenarioSearch(serialized.search);
  assert.equal(restored.state.condition,original.condition);
  assert.equal(restored.state.cognition,original.cognition);
  assert.equal(restored.state.subtype,original.subtype);
  assert.deepEqual([...restored.state.targets].sort(),[...original.targets].sort());
  assert.deepEqual([...restored.state.behaviors].sort(),[...original.behaviors].sort());
  assert.deepEqual([...restored.state.risks].sort(),[...original.risks].sort());
  assert.deepEqual([...restored.state.safety].sort(),[...original.safety].sort());
  assert.equal(restored.state.sus,false);
  assert.equal(restored.drug,'quetiapine');
  const url=api.scenarioShareUrl({origin:'https://psicogeri.com.br',pathname:'/',state:original,drug:'quetiapine',tab:'medicamentos'});
  assert.match(url,/^https:\/\/psicogeri.com.br\/\?/);
  assert.match(url,/#medicamentos$/);
  const again=api.parseScenarioSearch(new URL(url).search);
  assert.equal(again.state.condition,'bpsd');
  assert.equal(again.drug,'quetiapine');
});

test('invalid URL values are ignored and hash tabs stay independent of the query string',()=>{
  const restored=api.parseScenarioSearch('quadro=naoexiste&cognicao=preserved&apresentacao=episode&riscos=falls,inventado&medicamento=naoexiste');
  assert.equal(restored.state.condition,'');
  assert.equal(restored.state.cognition,'preserved');
  assert.equal(restored.state.subtype,'');
  assert.deepEqual([...restored.state.risks],['falls']);
  assert.equal(restored.drug,'');
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'cenario'}).search,'');
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'desprescricao'}).hash,'desprescricao');
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'interacoes'}).hash,'interacoes');
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'inexistente'}).hash,'');
});

test('clinical summary includes scenario, options, attention points and the decision-support warning',()=>{
  const state=scenario();
  const summary=api.buildClinicalSummary(state);
  assert.match(summary,/PsicoGeriatria — resumo do cenário clínico/);
  assert.match(summary,/Quadro: Depressão/);
  assert.match(summary,/Perfil cognitivo: Cognição preservada/);
  assert.match(summary,/Insônia/);
  assert.match(summary,/Baixo apetite/);
  assert.match(summary,/Quedas \/ ortostase/);
  assert.match(summary,/QT prolongado/);
  assert.match(summary,/Principais opções discutidas:/);
  assert.match(summary,/Sertralina/);
  assert.match(summary,/Pontos de atenção:/);
  assert.match(summary,/Aviso: ferramenta de apoio à decisão clínica/);
  assert.match(summary,new RegExp(api.CLINICAL_SUMMARY_DISCLAIMER.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));
  const plan=api.clinicalPlan(state);
  assert.ok(plan.options.length>0);
  assert.ok(plan.options.some(item=>summary.includes(api.drugs[item.id].name)));
});

test('cross-tab context reuses existing exclusion and precaution rules',()=>{
  const seizure=scenario({risks:new Set(['seizure'])});
  assert.equal(api.hasActiveScenario(seizure),true);
  const bupropion=api.drugScenarioAlerts('bupropion',seizure);
  assert.ok(bupropion.some(message=>/contraindicado em transtorno convulsivo/i.test(message)));
  const existing=api.medicationExclusions('bupropion',seizure.cognition,seizure.risks,{});
  assert.ok(existing.some(item=>bupropion.includes(item.reason)));
  const qt=scenario({risks:new Set(['qt'])});
  const escitalopram=api.drugScenarioAlerts('escitalopram',qt);
  assert.ok(escitalopram.some(message=>/QT/i.test(message)));
  const banner=api.patientContextBannerHTML('bupropion',seizure);
  assert.match(banner,/CONTEXTO ATIVO DO CENÁRIO/);
  assert.match(banner,/Voltar ao cenário/);
  assert.match(banner,/Limpar contexto/);
  assert.match(banner,/Alertas deste medicamento no cenário ativo/);
  assert.equal(api.patientContextBannerHTML('bupropion',api.cloneScenarioState()), '');
  assert.equal(api.switchSupported('sertraline'),true);
  assert.equal(api.switchSupported('melatonin'),false);
  assert.ok(api.associationContextsForDrug('sertraline').includes('unipolar'));
  assert.equal(api.preferredAssociationContext('sertraline',scenario()),'unipolar');
  const actions=api.drugQuickActionsHTML('sertraline');
  assert.match(actions,/data-switch-drug="sertraline"/);
  assert.match(actions,/data-assoc-drug="sertraline"/);
  assert.match(actions,/data-check-interactions="sertraline"/);
});

test('PWA manifest, icons and service worker are present and valid',()=>{
  const manifest=JSON.parse(readFileSync(path.join(dist,'manifest.webmanifest'),'utf8'));
  assert.equal(manifest.name,'PsicoGeriatria');
  assert.equal(manifest.short_name,'PsicoGeri');
  assert.equal(manifest.display,'standalone');
  assert.equal(manifest.start_url,'/');
  assert.equal(manifest.scope,'/');
  assert.equal(manifest.lang,'pt-BR');
  assert.equal(manifest.theme_color,'#67365b');
  assert.equal(manifest.background_color,'#f8f5ef');
  assert.ok(manifest.icons.some(icon=>icon.sizes==='192x192'&&icon.src==='icon-192.png'));
  assert.ok(manifest.icons.some(icon=>icon.sizes==='512x512'&&icon.src==='icon-512.png'));
  assert.deepEqual(pngSize(path.join(dist,'icon-192.png')),{width:192,height:192});
  assert.deepEqual(pngSize(path.join(dist,'icon-512.png')),{width:512,height:512});
  assert.equal(existsSync(path.join(dist,'apple-touch-icon.png')),true);
  assert.match(html,/rel="manifest" href="manifest.webmanifest"/);
  assert.match(html,/rel="apple-touch-icon" href="apple-touch-icon.png"/);
  assert.match(html,/name="theme-color" content="#67365b"/);
  const sw=readFileSync(path.join(dist,'sw.js'),'utf8');
  assert.match(sw,/psicogeri-v14/);
  assert.match(sw,/caches\.delete/);
  assert.match(sw,/networkFirst/);
  assert.match(sw,/cacheFirst/);
  assert.match(sw,/\.\/index\.html/);
  assert.match(sw,/\.\/app\.js/);
  assert.match(sw,/\.\/scenario-state\.js/);
  assert.match(sw,/\.\/fonts\/dm-sans-latin\.woff2/);
  assert.match(sw,/\.\/icon-192\.png/);
  const app=readFileSync(path.join(dist,'app.js'),'utf8');
  assert.match(app,/serviceWorker' in navigator/);
  assert.match(app,/serviceWorker\.register\('\.\/sw\.js'\)/);
  assert.match(html,/Copiar|scenario-state\.js/);
  assert.match(readFileSync(path.join(dist,'style.css'),'utf8'),/@media print/);
});
