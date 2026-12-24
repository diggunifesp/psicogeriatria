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
const app=readFileSync(path.join(__dirname,'../dist/app.js'),'utf8');
vm.runInContext(app.slice(0,app.indexOf('function renderBehaviorChoices')),site);
const api=vm.runInContext('({clinicalProfiles,drugs,clinicalRange,clinicalRangeContains,clinicalScale,clinicalDosePanel,clinicalDoseSelectionHTML,clinicalProfileDialog,clinicalProfileApplications,clinicalReferencePlan,clinicalProfileNotices,clinicalProfileReferences,emptyScenario,additionalClinicalApplications})',site);
const scenario=(overrides={})=>({...api.emptyScenario(),condition:'reference',cognition:'preserved',subtype:'pain',...overrides});
const ids=plan=>Array.from(plan.rows,entry=>entry.id);

test('thirty enriched profiles map to the existing catalogue and retain source pages and safety content',()=>{
  assert.equal(Object.keys(api.drugs).length,69);
  assert.equal(Object.keys(api.clinicalProfiles).length,30);
  for(const [id,p] of Object.entries(api.clinicalProfiles)) {
    assert.ok(api.drugs[id],id);
    assert.ok(p.stahlPages&&p.monitor&&p.review&&p.timing&&p.interactions&&p.warning,id);
    assert.ok(p.references.length>=2,id);
    assert.doesNotMatch(api.clinicalProfileReferences(id),/undefined|javascript:/);
    for(const [,url] of p.references) assert.equal(new URL(url).protocol,'https:');
    assert.deepEqual(Array.from(p.doses),Array.from(new Set(p.doses)).sort((a,b)=>a-b));
  }
});
test('lithium presents age-specific maintenance concentrations without labeling them as oral doses',()=>{
  const p=api.clinicalProfiles.lithium,markup=api.clinicalDosePanel('lithium');
  assert.match(markup,/Litemia de referência/);
  assert.match(markup,/0,4 mmol\/L/);
  assert.doesNotMatch(markup,/mg\/dia|Dose diária de referência/);
  assert.equal(api.clinicalRange(p.indications[0],p),'0,4–0,8 mmol/L');
  assert.equal(api.clinicalRangeContains(p.indications[1],.8),false);
  assert.match(api.clinicalDoseSelectionHTML('lithium',1.2),/Fora das faixas de manutenção/);
});
test('Beers avoidance is strictly above 6 mg and is not rounded into the low-dose doxepin range',()=>{
  const p=api.clinicalProfiles.doxepinLow,row=p.indications.find(row=>row.greaterThan!==undefined);
  assert.equal(api.clinicalRangeContains(row,6),false);
  assert.equal(api.clinicalRangeContains(row,6.01),true);
  assert.equal(api.clinicalRangeContains(row,10),true);
  assert.equal(api.clinicalRange(row,p),'> 6 mg/dia');
});
test('non-dose, formulation and titration profiles never invent numeric controls',()=>{
  for(const [id,p] of Object.entries(api.clinicalProfiles)) {
    const markup=api.clinicalDosePanel(id);
    if(p.doses.length) {
      assert.match(markup,/id="clinical-dose-slider"/);
      const scale=api.clinicalScale(p);
      assert.equal(scale.position(p.doses[0]),0);
      assert.ok(Math.abs(scale.position(p.doses.at(-1))-100)<1e-8);
    } else assert.doesNotMatch(markup,/type="range"|clinical-dose-slider|NaN|undefined/);
  }
});
test('clinical profiles keep the original radar and legacy details while preserving drug data',()=>{
  const before=JSON.stringify(api.drugs);
  for(const id of Object.keys(api.clinicalProfiles)) {
    const markup=api.clinicalProfileDialog(id,'<p>Legacy access and presentations</p>',null);
    assert.equal((markup.match(/role="tabpanel"/g)||[]).length,4);
    assert.match(markup,/Resumo e doses/);
    assert.match(markup,/Apresentações/);
    assert.match(markup,/Monitoramento/);
    assert.match(markup,/Segurança/);
    assert.match(markup,/Legacy access and presentations/);
    assert.doesNotMatch(markup,/undefined|NaN/);
    if(api.drugs[id].profile) assert.equal((markup.match(/class="radar-series"/g)||[]).length,1);
  }
  assert.equal(JSON.stringify(api.drugs),before);
  assert.ok(api.clinicalProfileApplications('quetiapine').includes('resistant'));
  assert.ok(api.clinicalProfileApplications('mirtazapine').includes('sleep'));
});
test('reference applications respect incomplete scenarios, emergencies and existing exclusions',()=>{
  assert.deepEqual(ids(api.clinicalReferencePlan(scenario({cognition:''}))),[]);
  assert.deepEqual(ids(api.clinicalReferencePlan(scenario({safety:new Set(['crisis'])}))),[]);
  const pain=api.clinicalReferencePlan(scenario());
  assert.deepEqual(ids(pain),['duloxetine','gabapentin','pregabalin']);
  assert.ok(pain.excluded.some(entry=>entry.id==='amitriptyline'));
  const renal=api.clinicalReferencePlan(scenario({risks:new Set(['kidney'])}));
  assert.ok(!ids(renal).includes('duloxetine'));
  const opioids=api.clinicalReferencePlan(scenario({risks:new Set(['opioids'])}));
  assert.ok(!ids(opioids).includes('gabapentin'));
  assert.ok(!ids(opioids).includes('pregabalin'));
  const qt=api.clinicalReferencePlan(scenario({subtype:'dysthymia',risks:new Set(['qt'])}));
  assert.deepEqual(ids(qt),[]);
});
test('exceptional delirium discussion requires both safety criteria and excludes Lewy sensitivity',()=>{
  for(const safety of [new Set(),new Set(['deliriumReviewed']),new Set(['deliriumSevere'])])
    assert.deepEqual(ids(api.clinicalReferencePlan(scenario({subtype:'delirium',safety}))),[]);
  const safety=new Set(['deliriumReviewed','deliriumSevere']);
  assert.deepEqual(ids(api.clinicalReferencePlan(scenario({subtype:'delirium',safety}))),['haloperidol']);
  const lewy=api.clinicalReferencePlan(scenario({subtype:'delirium',safety,cognition:'lewy'}));
  assert.deepEqual(ids(lewy),[]);
  assert.ok(lewy.excluded.some(entry=>entry.id==='haloperidol'));
});
test('all additional applications and registered vulnerabilities produce complete, inspectable results',()=>{
  const risks=vm.runInContext('Object.keys(risks)',site);
  for(const subtype of api.additionalClinicalApplications) {
    for(const risk of ['',...risks]) {
      const plan=api.clinicalReferencePlan(scenario({subtype,risks:new Set(risk?[risk]:[]),safety:new Set(['deliriumReviewed','deliriumSevere'])}));
      assert.doesNotMatch(JSON.stringify(plan),/undefined|NaN/);
      for(const {id} of plan.rows) assert.ok(api.drugs[id]&&api.clinicalProfiles[id]);
    }
  }
  assert.deepEqual(Array.from(api.clinicalProfileNotices('quetiapine',null)),[]);
  assert.ok(api.clinicalProfileNotices('quetiapine',scenario({cognition:'alzheimer',risks:new Set(['falls'])})).some(message=>message.includes('mortalidade')));
});
