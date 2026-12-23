const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const css=readFileSync(path.join(dist,'style.css'),'utf8');
const app=readFileSync(path.join(dist,'app.js'),'utf8');

test('mobile Cenário keeps Ver opções geradas as the only results scroll trigger',()=>{
  assert.match(html,/id="jump-results"[^>]*>Ver opções geradas<\/button>/);
  assert.match(css,/@media\(max-width:710px\)[\s\S]*\.jump-results\{display:inline-flex/);
  assert.match(app,/function updateJumpResults\(hasResults\)/);
  assert.match(app,/jump\.hidden=!\(mobile && hasResults && !resultsAreVisible\(\)\)/);
  assert.match(app,/\$\('jump-results'\)\?\.addEventListener\('click',\(\)=>\{[\s\S]*\$\('results'\)\.scrollIntoView\(\{behavior:reduce\?'auto':'smooth',block:'start'\}\)/);
  assert.doesNotMatch(app,/mobileResultsArmed/);
  assert.doesNotMatch(app,/maybeRevealResults/);
  const scrolls=[...app.matchAll(/scrollIntoView/g)];
  assert.equal(scrolls.length,1);
  const jumpHandler=app.slice(app.indexOf("$('jump-results')"));
  assert.match(jumpHandler,/scrollIntoView/);
  const formChange=app.slice(app.indexOf("$('case-form').addEventListener('change'"),app.indexOf("$('reset').addEventListener"));
  assert.doesNotMatch(formChange,/scrollIntoView/);
});
