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
  emptyScenarioState,parseScenarioSearch,serializeScenarioState,buildClinicalSummary,hasActiveScenario
})`,site);

const cenario=html.slice(html.indexOf('<section id="cenario"'),html.indexOf('<section id="medicamentos"'));

test('Cenário sidebar keeps the three core dropdowns visible and four collapsed blocks in order',()=>{
  assert.match(cenario,/id="condition"/);
  assert.match(cenario,/id="cognition"/);
  assert.match(cenario,/id="subtype"/);
  const blocks=[...cenario.matchAll(/<details id="(case-symptoms|prior-trials|case-vulnerabilities|case-safety)" class="case-block/g)].map(match=>match[1]);
  assert.deepEqual(blocks,['case-symptoms','prior-trials','case-vulnerabilities','case-safety']);
  assert.doesNotMatch(cenario,/<details id="case-symptoms"[^>]*\sopen/);
  assert.doesNotMatch(cenario,/<details id="prior-trials"[^>]*\sopen/);
  assert.doesNotMatch(cenario,/<details id="case-vulnerabilities"[^>]*\sopen/);
  assert.doesNotMatch(cenario,/<details id="case-safety"[^>]*\sopen/);
  assert.match(cenario,/case-block-title">Sintomas</);
  assert.match(cenario,/case-block-title">Uso prévio</);
  assert.match(cenario,/case-block-title">Vulnerabilidades</);
  assert.match(cenario,/case-block-title">Segurança e SUS</);
  assert.match(cenario,/Mais vulnerabilidades clínicas/);
  assert.match(cenario,/id="prefer-sus"/);
  assert.match(cenario,/Risco imediato de auto ou heteroagressão|id="checks"/);
  assert.doesNotMatch(cenario,/Sintomas e prioridades/);
  assert.doesNotMatch(cenario,/Contexto de segurança/);
  const symptomsAt=cenario.indexOf('id="case-symptoms"');
  const priorAt=cenario.indexOf('id="prior-trials"');
  const risksAt=cenario.indexOf('id="case-vulnerabilities"');
  const safetyAt=cenario.indexOf('id="case-safety"');
  const conditionAt=cenario.indexOf('id="condition"');
  assert.ok(conditionAt<symptomsAt && symptomsAt<priorAt && priorAt<risksAt && risksAt<safetyAt);
});

test('collapsed blocks expose count badges, chevrons and compact chip styles',()=>{
  for(const id of ['symptoms-count','prior-trials-count','vulnerabilities-count','safety-count']) {
    assert.match(cenario,new RegExp(`id="${id}"[^>]*hidden`));
  }
  assert.equal((cenario.match(/case-block-chevron/g)||[]).length,4);
  assert.match(css,/\.case-block>summary\{display:flex;align-items:center;justify-content:space-between/);
  assert.match(css,/\.case-block-count,.prior-trials-count\{[^}]*background:var\(--plum\)/);
  assert.match(css,/\.case-panel \.chip span\{[^}]*padding:5px 10px/);
  assert.match(css,/\.case-panel \.chip span\{[^}]*font-size:13px/);
  assert.match(css,/\.case-panel \.chip span\{[^}]*line-height:1\.25/);
  assert.match(css,/\.case-panel \.chips\{gap:6px\}/);
  assert.match(css,/\.prior-trial-chip\{display:inline-flex;align-items:center;justify-content:center;gap:6px;line-height:1;padding:6px 10px/);
  assert.match(css,/\.prior-trial-remove\{display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;padding:0;margin:0/);
  assert.match(app,/function renderCaseBlocks/);
  assert.match(app,/safetyNeedsConfirmation/);
  assert.match(app,/prior-trial-remove/);
  assert.match(app,/<svg viewBox="0 0 12 12"/);
});

test('shared URLs keep tried= compatibility and surface Uso prévio in the clinical summary',()=>{
  const restored=api.parseScenarioSearch('quadro=depression&cognicao=preserved&apresentacao=episode&tried=bupropion,venlafaxine,vortioxetine&sintomas=insomnia,pain&riscos=falls');
  assert.equal(api.hasActiveScenario(restored.state),true);
  assert.deepEqual([...restored.state.priorTrials].sort(),['bupropion','venlafaxine','vortioxetine']);
  assert.deepEqual([...restored.state.targets].sort(),['insomnia','pain']);
  assert.deepEqual([...restored.state.risks],['falls']);
  const serialized=api.serializeScenarioState(restored.state,{tab:'cenario'});
  assert.match(serialized.search,/tried=/);
  const summary=api.buildClinicalSummary(restored.state);
  assert.match(summary,/Uso prévio: Bupropiona, Venlafaxina, Vortioxetina/);
  assert.match(summary,/Sintomas: /);
  assert.match(summary,/Vulnerabilidades: Quedas \/ ortostase/);
  assert.doesNotMatch(summary,/Tentativas prévias/);
  const empty=api.emptyScenarioState();
  assert.equal(empty.priorTrials.size,0);
});
