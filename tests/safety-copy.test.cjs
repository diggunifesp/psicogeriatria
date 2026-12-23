const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const site=vm.createContext();
const html=readFileSync(path.join(__dirname,'../dist/index.html'),'utf8');
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(__dirname,'../dist',name),'utf8'),site,{filename:name});
}
const {drugs,modeledExclusions,riskRules}=vm.runInContext('({drugs,modeledExclusions,riskRules})',site);

const aliases={
  lithium:['lítio','litio'],
  duloxetine:['duloxetina'],
  bupropion:['bupropiona'],
  agomelatine:['agomelatina'],
  valproate:['valproato','divalproato'],
  lithiumCarbonate:['carbonato de lítio'],
};

function tokensFor(id) {
  const name=drugs[id].name.toLowerCase();
  const extra=aliases[id]??[];
  const words=name.split(/[^a-záéíóúâêôãõç]+/i).filter(word=>word.length>=5);
  return [...new Set([name,...extra,...words])];
}

test('lithium kidney copy no longer mentions duloxetine',()=>{
  const reasons=modeledExclusions('lithium').filter(item=>item.risk==='kidney').map(item=>item.reason).join(' ');
  assert.match(reasons,/lítio/i);
  assert.doesNotMatch(reasons,/duloxetina/i);
  const duloxetine=modeledExclusions('duloxetine').filter(item=>item.risk==='kidney').map(item=>item.reason).join(' ');
  assert.match(duloxetine,/duloxetina/i);
  assert.doesNotMatch(duloxetine,/lítio/i);
});

test('shared safety reasons do not cite a different medicine',()=>{
  const ids=Object.keys(drugs);
  for(const id of ids) {
    for(const item of modeledExclusions(id)) {
      const reason=item.reason.toLowerCase();
      for(const other of ids) {
        if(other===id) continue;
        for(const token of tokensFor(other)) {
          if(token.length<5) continue;
          if(reason.includes(token)) {
            const group=Object.values(riskRules).flat().find(rule=>rule[2]===item.reason)?.[1]??'';
            assert.ok(group.split(' ').includes(other), `${id} cites ${other} via "${token}" in: ${item.reason}`);
          }
        }
      }
    }
  }
});

test('psychiatrienet group labels are in Brazilian Portuguese',()=>{
  const groups=vm.runInContext('psychiatrienetAntipsychoticGroups',site);
  assert.equal(groups.aripiprazole,'Agonista parcial');
  assert.equal(groups.brexpiprazole,'Agonista parcial');
  assert.equal(groups.ziprasidone,'Demais antipsicóticos');
});
