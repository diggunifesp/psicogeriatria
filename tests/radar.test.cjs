const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const site = vm.createContext();
const html = readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(__dirname,'../dist',name),'utf8'),site,{filename:name});
}
vm.runInContext(`
  const escapeHTML=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const state={targets:new Set()};
`,site);
const {radarPoint,radarSVG,radarAxisDetails,renderRadar,renderIndividualRadar,drugs} =
  vm.runInContext('({radarPoint,radarSVG,radarAxisDetails,renderRadar,renderIndividualRadar,drugs})',site);

test('zero stays at the center and the same qualitative level has the same radius on every axis',()=>{
  for(let axis=0;axis<8;axis++) {
    assert.deepEqual(Array.from(radarPoint(axis,0)),[300,230]);
    for(const [level,radius] of [[1,50],[2,100],[3,150]]) {
      const [x,y]=radarPoint(axis,level);
      assert.ok(Math.abs(Math.hypot(x-300,y-230)-radius)<1e-8);
    }
  }
  assert.deepEqual(Array.from(radarPoint(0,3)),[300,80]);
  assert.deepEqual(Array.from(radarPoint(2,3)),[450,230]);
});

test('overlapping profiles retain separate traces, markers and accessible axis controls',()=>{
  const markup=radarSVG(['sertraline','escitalopram','bupropion']);
  assert.equal((markup.match(/class="radar-series"/g)||[]).length,3);
  assert.equal((markup.match(/class="radar-axis-button /g)||[]).length,8);
  for(const id of ['sertraline','escitalopram','bupropion']) assert.ok(markup.includes(`data-radar-series="${id}"`));
  for(const shape of ['circle','square','diamond']) assert.ok(markup.includes(`data-marker="${shape}"`));
  for(const pattern of ['','8 4','3 3']) assert.ok(markup.includes(`stroke-dasharray="${pattern}"`));
  assert.ok(markup.includes('aria-label="Ver níveis de Prolongamento de QT"'));
  const readout=radarAxisDetails(['sertraline','escitalopram','bupropion'],5);
  assert.match(readout,/Sertralina<\/dt><dd>Baixo/);
  assert.match(readout,/Escitalopram<\/dt><dd>Moderado/);
  assert.match(readout,/Bupropiona<\/dt><dd>Pouco característico/);
});

test('rendering the comparison and individual chart never changes clinical profiles',()=>{
  const before=JSON.stringify(Object.fromEntries(Object.entries(drugs).map(([id,d])=>[id,d.profile])));
  const markup=renderRadar(['mirtazapine','sertraline','escitalopram'],{options:[]});
  assert.match(markup,/data-radar-ids="mirtazapine sertraline escitalopram"/);
  assert.match(markup,/aria-label="Destacar Mirtazapina" aria-pressed="false"/);
  assert.match(markup,/data-radar-reset hidden/);
  const individual=renderIndividualRadar('sertraline');
  assert.match(individual,/data-radar-ids="sertraline"/);
  assert.equal((individual.match(/class="radar-series"/g)||[]).length,1);
  assert.equal(JSON.stringify(Object.fromEntries(Object.entries(drugs).map(([id,d])=>[id,d.profile]))),before);
});

test('clearing all comparison checkboxes shows an empty state without stale series or legend',()=>{
  const markup=renderRadar([],{options:[]});
  assert.match(markup,/Marque um medicamento nos cartões/);
  assert.doesNotMatch(markup,/class="radar-series"|data-radar-drug=|class="radar-detail"/);
});
