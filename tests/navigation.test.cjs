const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const css=readFileSync(path.join(dist,'style.css'),'utf8');
const app=readFileSync(path.join(dist,'app.js'),'utf8');
const scenario=readFileSync(path.join(dist,'scenario-state.js'),'utf8');
const interactions=readFileSync(path.join(dist,'interactions.js'),'utf8');
const deprescribing=readFileSync(path.join(dist,'deprescribing.js'),'utf8');
const scales=readFileSync(path.join(dist,'scales.js'),'utf8');
const site=vm.createContext({URLSearchParams,URL});
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({SCENARIO_TABS,serializeScenarioState,cloneScenarioState,scenarioShareUrl})`,site);

const TAB_ORDER=[
  ['cenario','Cenário'],
  ['medicamentos','Medicamentos'],
  ['trocas','Trocas'],
  ['desprescricao','Desprescrição'],
  ['associacoes','Associações'],
  ['interacoes','Interações'],
  ['escalas','Escalas'],
  ['evidencias','Evidências'],
];

test('top navigation exposes eight tabs in the planned order with a short Cenário label',()=>{
  const nav=html.match(/<nav aria-label="Navegação principal">([\s\S]*?)<\/nav>/)?.[1]??'';
  const tabs=[...nav.matchAll(/<a href="#([^"]+)" data-tab="([^"]+)">([^<]+)<\/a>/g)].map(([,href,tab,label])=>({href,tab,label}));
  assert.deepEqual(tabs.map(item=>item.tab),TAB_ORDER.map(([id])=>id));
  assert.deepEqual(tabs.map(item=>item.href),TAB_ORDER.map(([id])=>id));
  assert.deepEqual(tabs.map(item=>item.label),TAB_ORDER.map(([,label])=>label));
  assert.doesNotMatch(html,/data-tab="cenario">Cenário clínico</);
  assert.doesNotMatch(html,/Uso profissional · apoio à decisão/);
  assert.match(html,/class="site-footer"/);
  assert.match(html,/Não substitui o julgamento clínico individualizado/);
  for(const [id] of TAB_ORDER) {
    assert.match(html,new RegExp(`<section id="${id}"`));
  }
  assert.deepEqual(Array.from(api.SCENARIO_TABS),TAB_ORDER.map(([id])=>id));
});

test('Trocas and Associações stay focused, while Desprescrição and Interações have dedicated views',()=>{
  const trocas=html.slice(html.indexOf('<section id="trocas"'),html.indexOf('<section id="desprescricao"'));
  const desprescricao=html.slice(html.indexOf('<section id="desprescricao"'),html.indexOf('<section id="associacoes"'));
  const associacoes=html.slice(html.indexOf('<section id="associacoes"'),html.indexOf('<section id="interacoes"'));
  const interacoes=html.slice(html.indexOf('<section id="interacoes"'),html.indexOf('<section id="escalas"'));
  assert.match(trocas,/id="switch-panel"/);
  assert.doesNotMatch(trocas,/id="deprescribing-panel"/);
  assert.doesNotMatch(trocas,/data-trocas-mode=/);
  assert.match(trocas,/TROCAS DE MEDICAÇÃO/);
  assert.doesNotMatch(trocas,/Combinar Estabilizadores de Humor/);
  assert.doesNotMatch(trocas,/data-switch-operation/);
  assert.match(desprescricao,/id="deprescribing-panel"/);
  assert.match(desprescricao,/<h1>Desprescrição<span>/);
  assert.match(associacoes,/id="association-panel"/);
  assert.match(associacoes,/id="combo-form"/);
  assert.doesNotMatch(associacoes,/id="interaction-panel"/);
  assert.doesNotMatch(associacoes,/data-assoc-page-mode=/);
  assert.match(interacoes,/id="interaction-panel"/);
  assert.match(interacoes,/<h1>Interações<span>/);
  assert.match(interacoes,/id="interaction-search"/);
});

test('hash routing and shareable URLs accept #desprescricao and #interacoes',()=>{
  assert.match(scenario,/const SCENARIO_TABS = \['cenario','medicamentos','trocas','desprescricao','associacoes','interacoes','escalas','evidencias'\]/);
  assert.match(app,/return SCENARIO_TABS\.includes\(id\)\?id:'cenario'/);
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'desprescricao'}).hash,'desprescricao');
  assert.equal(api.serializeScenarioState(api.cloneScenarioState(),{tab:'interacoes'}).hash,'interacoes');
  const deprescribingUrl=api.scenarioShareUrl({origin:'https://psicogeri.com.br',pathname:'/',state:api.cloneScenarioState(),tab:'desprescricao'});
  const interactionsUrl=api.scenarioShareUrl({origin:'https://psicogeri.com.br',pathname:'/',state:api.cloneScenarioState(),tab:'interacoes'});
  assert.equal(deprescribingUrl,'https://psicogeri.com.br/#desprescricao');
  assert.equal(interactionsUrl,'https://psicogeri.com.br/#interacoes');
  assert.match(app,/tab==='desprescricao'/);
  assert.match(app,/tab==='interacoes'/);
});

test('cross-links open Interações with the drug preselected and Desprescrição on the anticholinergic guide',()=>{
  assert.match(scenario,/data-check-interactions=/);
  assert.match(scenario,/Checar interações com este fármaco/);
  assert.match(interactions,/function openInteractionChecker/);
  assert.match(interactions,/location\.hash='interacoes'/);
  assert.match(interactions,/interactionState\.selected=\[\.\.\.interactionState\.selected,drugId\]/);
  assert.match(interactions,/data-check-interactions/);
  assert.doesNotMatch(interactions,/location\.hash='associacoes'/);
  assert.match(scales,/data-open-deprescribing="anticholinergic"/);
  assert.match(scales,/Ver guia de desprescrição/);
  assert.match(deprescribing,/function openDeprescribingGuide/);
  assert.match(deprescribing,/location\.hash='desprescricao'/);
  assert.match(deprescribing,/data-open-deprescribing/);
  assert.match(deprescribing,/is-highlighted/);
  assert.doesNotMatch(deprescribing,/location\.hash='trocas'/);
  assert.match(interactions,/data-open-deprescribing="anticholinergic"/);
});

test('desktop centers the eight tabs and mobile opens a left drawer',()=>{
  assert.match(html,/id="nav-wrap"/);
  assert.match(html,/id="nav-toggle"[^>]*aria-label="Abrir menu"[^>]*aria-expanded="false"/);
  assert.match(html,/id="nav-close"[^>]*aria-label="Fechar menu"/);
  assert.match(html,/id="nav-backdrop"/);
  assert.match(html,/<button type="button" class="nav-toggle"[\s\S]*?<a class="brand"/);
  assert.match(css,/\.header-inner\{[^}]*display:flex/);
  assert.match(css,/\.header-inner\{[^}]*gap:0/);
  assert.match(css,/\.nav-wrap\{[^}]*justify-content:center/);
  assert.match(css,/\.nav-wrap\{[^}]*flex:1 1 auto/);
  assert.match(css,/\.brand\{flex:0 0 auto\}/);
  assert.match(css,/\.workspace\{display:grid;grid-template-columns:304px minmax\(0,1fr\);gap:20px/);
  assert.doesNotMatch(css,/\.header-inner\{[^}]*grid-template-columns:304px minmax\(0,1fr\)/);
  assert.match(css,/nav a\{[^}]*font-size:15\.5px/);
  assert.match(css,/@media\(max-width:1280px\)\{[\s\S]*nav a\{font-size:14\.5px\}/);
  assert.match(css,/@media\(max-width:1024px\)\{[\s\S]*nav a\{font-size:13px/);
  assert.doesNotMatch(css,/@media\(max-width:1024px\)\{[\s\S]*flex:1 0 100%/);
  assert.match(css,/@media\(max-width:900px\)\{[\s\S]*\.nav-toggle\{display:inline-flex/);
  assert.match(css,/@media\(max-width:900px\)\{[\s\S]*left:0/);
  assert.match(css,/@media\(max-width:900px\)\{[\s\S]*translateX\(-104%\)/);
  assert.match(css,/@media\(max-width:900px\)\{[\s\S]*min-height:48px/);
  assert.match(css,/body\.nav-open\{overflow:hidden\}/);
  assert.match(app,/function setNavDrawer/);
  assert.match(app,/aria-label="Abrir menu"|Abrir menu/);
  assert.match(app,/event\.key==='Escape'/);
  assert.match(app,/nav-backdrop/);
  assert.match(app,/closeNavDrawer/);
  assert.doesNotMatch(app,/function updateNavScrollState/);
  assert.match(readFileSync(path.join(dist,'sw.js'),'utf8'),/psicogeri-v15/);
});
