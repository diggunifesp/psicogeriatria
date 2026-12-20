const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const site=vm.createContext();
const html=readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(__dirname,'../dist',name),'utf8'),site,{filename:name});
}
const {drugs,pricing,retailPriceNotes,retailPriceReference}=vm.runInContext('({drugs,pricing,retailPriceNotes,retailPriceReference})',site);

test('every medicine has an auditable price or an explicit quotation limitation',()=>{
  for(const id of Object.keys(drugs)) {
    const p=pricing[id];
    if(!p) {
      assert.ok(retailPriceNotes[id]?.detail,id);
      assert.ok(retailPriceNotes[id].sources.length,id);
      continue;
    }
    assert.ok(Number.isFinite(p.qty)&&p.qty>0,id);
    assert.ok(p.strength&&p.offers.length,id);
    for(const [label,amount,url] of p.offers) {
      assert.ok(label&&Number.isFinite(amount)&&amount>0,id);
      assert.match(url,/^https:\/\//,id);
    }
    assert.ok(Number.isFinite(retailPriceReference(p).amount),id);
  }
});

test('monthly references normalize packages with 20, 28 and 50 oral units',()=>{
  for(const [id,expected] of [['clomipramine',81.21],['paliperidone',593.9142857142857],['ferrous',6.342]]) {
    const estimate=retailPriceReference(pricing[id]);
    assert.equal(estimate.unit,'mês');
    assert.equal(estimate.monthly,true);
    assert.ok(Math.abs(estimate.amount-expected)<1e-8,id);
  }
});

test('supervised medicines retain per-unit prices without a daily-use extrapolation',()=>{
  const expected={ketamine:[15.8368,'ampola'],esketamine:[2647.82,'dispositivo'],donanemab:[5794.68,'frasco']};
  for(const [id,[amount,unit]] of Object.entries(expected)) {
    const estimate=retailPriceReference(pricing[id]);
    assert.equal(estimate.monthly,false,id);
    assert.equal(estimate.unit,unit,id);
    assert.ok(Math.abs(estimate.amount-amount)<1e-8,id);
    assert.ok(pricing[id].costNote,id);
  }
  assert.equal(pricing.doxepinLow,undefined);
  assert.equal(pricing.lecanemab,undefined);
});
