const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const css=readFileSync(path.join(dist,'style.css'),'utf8');
const app=readFileSync(path.join(dist,'app.js'),'utf8');
const profiles=readFileSync(path.join(dist,'clinical-profiles.js'),'utf8');
const interactions=readFileSync(path.join(dist,'interactions.js'),'utf8');
const deprescribing=readFileSync(path.join(dist,'deprescribing.js'),'utf8');
const site=vm.createContext();
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
vm.runInContext(app.slice(0,app.indexOf('function renderBehaviorChoices')),site);
const api=vm.runInContext('({drugs,clinicalProfiles,clinicalProfileDialog,drugFichaHTML,drugHighSeverityHTML,dysphagiaSheetHTML,practicalMonitoringHTML})',site);

test('catalog filters sit in one toolbar and catalog cards stay scannable',()=>{
  const medicamentos=html.slice(html.indexOf('<section id="medicamentos"'),html.indexOf('<section id="trocas"'));
  assert.match(medicamentos,/class="catalog-toolbar"/);
  assert.match(medicamentos,/id="drug-search"/);
  assert.match(medicamentos,/id="drug-category"/);
  assert.match(medicamentos,/id="drug-application"/);
  assert.match(medicamentos,/id="drug-sus"/);
  assert.match(medicamentos,/id="drug-dysphagia"/);
  assert.doesNotMatch(medicamentos,/30 fichas incluem aplicações/);
  assert.doesNotMatch(medicamentos,/catalog-applications/);
  assert.doesNotMatch(medicamentos,/catalog-filter-row/);
  assert.match(app,/function renderCatalogCard/);
  assert.match(app,/catalog-blurb/);
  assert.doesNotMatch(app,/Nomes comerciais: /);
  assert.match(css,/\.catalog-toolbar\{/);
  assert.match(css,/\.page-title-compact/);
  assert.match(html,/<h1>Decisão em Psicogeriatria<span>\.<\/span><\/h1>/);
});

test('medication sheet uses inner tabs, a discrete safety seal and keeps clinical actions',()=>{
  const lithium=api.drugFichaHTML('lithium',{
    original:'<p>Legacy access and presentations</p>',
    resumoLead:'<h3>Usos em discussão</h3><p>Uso</p>',
    monitoramentoLead:'<h3>Monitorização clínica e laboratorial</h3>',
    segurancaLead:'<h3>Eventos adversos</h3>',
  });
  assert.match(lithium,/Resumo e doses/);
  assert.match(lithium,/data-clinical-tab="seguranca"/);
  assert.match(lithium,/tab-alert-dot/);
  assert.match(lithium,/Ver segurança/);
  assert.match(lithium,/Alerta grave/);
  assert.match(lithium,/Copiar plano de monitoramento/);
  assert.match(lithium,/Ver condutas em situações graves/);
  assert.match(lithium,/Apresentações e disfagia/);
  assert.match(api.practicalMonitoringHTML('lithium'),/Copiar plano de monitoramento/);
  assert.match(profiles,/ArrowLeft/);
  assert.match(profiles,/data-ficha-jump/);
  const sertraline=api.clinicalProfileDialog('sertraline','<p>Acesso</p>',null);
  assert.equal((sertraline.match(/role="tabpanel"/g)||[]).length,4);
  const melatonin=api.drugFichaHTML('melatonin',{original:'<p>Acesso</p>',resumoLead:'<p>Uso</p>',monitoramentoLead:'<p>Monitor</p>',segurancaLead:'<p>Eventos</p>'});
  assert.match(melatonin,/data-clinical-tab="resumo"/);
  assert.doesNotMatch(melatonin,/tab-alert-dot/);
});

test('active scenario keeps copy actions compact and drops instructional filler',()=>{
  assert.match(html,/id="copy-scenario-link"/);
  assert.match(html,/id="copy-scenario-summary"/);
  assert.match(html,/id="scenario-copy-actions"/);
  assert.match(app,/syncScenarioCopyActions/);
  assert.doesNotMatch(app,/Toque ou clique no nome para abrir a ficha/);
  assert.match(app,/is-compact/);
  assert.match(css,/\.scenario-copy-actions/);
});

test('Interações drops duplicated catalog copy and the mid-page disclaimer',()=>{
  const heading='Inclui os 69 psicotrópicos do catálogo e co-medicações de alto risco em idosos.';
  assert.equal(html.split(heading).length-1,1);
  assert.doesNotMatch(interactions,/Inclui os 69 psicotrópicos/);
  assert.doesNotMatch(interactions,/INTERACTION_DISCLAIMER/);
  assert.match(html,/Não substitui o julgamento clínico individualizado/);
});

test('opening tab subtitles use the display heading serif across all eight views',()=>{
  const tabs=[
    ['cenario','Ferramenta de apoio à decisão clínica'],
    ['medicamentos','Consulte perfis clínicos, faixas de dose, monitorização, custo estimado e acesso.'],
    ['trocas','Consulte orientações do Psychiatrienet para troca entre antidepressivos e entre antipsicóticos orais.'],
    ['desprescricao','Guias práticos de redução gradual em idosos, com comparativo entre retirada e recaída e plano copiável para o prontuário.'],
    ['associacoes','Compare possibilidades para ampliar a resposta ao tratamento atual.'],
    ['interacoes','Selecione 2, 3 ou mais fármacos para ver riscos cumulativos e pares críticos, com resumo copiável para o prontuário.'],
    ['escalas','Aplique a carga anticolinérgica e as escalas GDS-15, PHQ-9, CAM e NPI-Q, com escore ao vivo e resumo para o prontuário.'],
    ['evidencias','Consulte as fontes e veja como a ferramenta organiza as opções.'],
  ];
  for(const [id,lead] of tabs){
    const start=html.indexOf(`<section id="${id}"`);
    const next=html.indexOf('<section id="',start+1);
    const section=html.slice(start,next===-1?html.length:next);
    assert.ok(section.includes(`</h1><p>${lead}</p>`),id);
  }
  assert.match(css,/:root\{[^}]*--title:"Instrument Serif","Instrument Serif Fallback",Georgia,serif/);
  assert.match(css,/h1\{font:400 clamp\(48px,5\.6vw,76px\)\/\.98 var\(--title\)/);
  assert.match(css,/\.page-title h1,\.page-title-compact h1\{font-size:clamp\(42px,4\.5vw,58px\);margin:4px 0 6px\}/);
  assert.match(css,/\.page-title\{[^}]*padding:22px 0 16px/);
  assert.match(css,/\.page-title-compact\{padding:22px 0 16px\}/);
  assert.doesNotMatch(css,/#cenario \.page-title h1\{/);
  assert.doesNotMatch(css,/\.page-title-compact h1\{font-size:clamp\(34px/);
  assert.doesNotMatch(css,/\.page-title-compact h1\{font-size:clamp\(30px/);
  assert.match(css,/@media\(max-width:710px\)\{[\s\S]*\.page-title h1,\.page-title-compact h1\{font-size:clamp\(32px,8\.5vw,42px\)\}/);
  assert.match(css,/\.page-title h1\+p\{[^}]*font-family:var\(--title\)/);
  assert.match(css,/\.page-title h1\+p\{[^}]*color:#756b72/);
  assert.match(css,/\.page-title h1\+p\{[^}]*font-size:clamp\(18px,1\.45vw,20px\)/);
  assert.match(css,/\.page-title h1\+p\{[^}]*line-height:1\.38/);
  assert.match(css,/\.page-title h1\+p\{[^}]*max-width:58ch/);
  assert.match(css,/\.page-title h1\+p\{font-size:17\.5px;line-height:1\.4;max-width:none\}/);
  assert.doesNotMatch(css,/\.page-title h1\+p\{[^}]*var\(--sans\)/);
  assert.doesNotMatch(css,/\.page-title h1\+p\{[^}]*font-family:[^;}]*sans-serif/);
  const laterSheets=['clinical-profiles.css','scales.css','entrega3.css','clinical-upgrade.css']
    .map(name=>readFileSync(path.join(dist,name),'utf8')).join('\n');
  assert.doesNotMatch(laterSheets,/\.page-title[^{]*p\{[^}]*font-family/);
  assert.doesNotMatch(laterSheets,/\.page-title h1\+p/);
});

test('Desprescrição keeps the taper scheme visible and folds secondary blocks',()=>{
  assert.match(deprescribing,/Esquema prático de redução gradual/);
  assert.match(deprescribing,/deprescribing-fold/);
  assert.match(deprescribing,/Quando considerar desprescrição/);
  assert.match(deprescribing,/Retirada vs recaída/);
  assert.match(deprescribing,/Copiar plano de desprescrição/);
  assert.match(readFileSync(path.join(dist,'sw.js'),'utf8'),/psicogeri-v16/);
  assert.match(html,/data-open-acute-alerts[\s\S]*id="copy-scenario-link"[\s\S]*id="copy-scenario-summary"[\s\S]*id="reset"/);
  assert.match(css,/\.catalog-toolbar \.catalog-filter-chip\{[^}]*display:inline-flex/);
  assert.match(css,/\.catalog-toolbar \.catalog-filter-chip\{[^}]*align-items:center/);
  assert.match(app,/active\.offsetLeft/);
  assert.match(app,/scheduleNavigationIndicator/);
});
