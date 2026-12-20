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
const {clinicalPlan,clinicalStart,drugs,sources,risks,conditions,drugPresentations,doseTotal,interactionFindings,commercialProducts,monitoringPlan,modeledExclusions}=vm.runInContext('({clinicalPlan,clinicalStart,drugs,sources,risks,conditions,drugPresentations,doseTotal,interactionFindings,commercialProducts,monitoringPlan,modeledExclusions})',site);
const ids=result=>Array.from(result.options,item=>item.id);
function input(overrides={}) {
  return {condition:'sleep',cognition:'preserved',subtype:'hypersomniaIdiopathic',targets:new Set(),behaviors:new Set(),risks:new Set(),safety:new Set(),sus:false,...overrides};
}
const plan=overrides=>clinicalPlan(input(overrides));

test('hypersomnia under investigation does not fall through to hypnotics or empirical stimulants',()=>{
  const result=plan({subtype:'hypersomnia'});
  assert.deepEqual(ids(result),[]);
  assert.match(result.title,/hipersonia/i);
  assert.ok(conditions.sleep[2].some(([id])=>id==='hypersomnia'));
  assert.deepEqual(ids(plan({cognition:''})),[]);
});

test('confirmed idiopathic hypersomnia proposes modafinil and does not extrapolate lisdexamfetamine',()=>{
  for(const safety of [new Set(),new Set(['refractory','hypersomniaReviewed'])]) {
    const result=plan({safety});
    assert.deepEqual(ids(result),['modafinil']);
    assert.match(result.options[0].reason,/off-label/);
  }
  assert.ok(plan().options[0].details[0].pending.length>0);
  assert.equal(plan({safety:new Set(['hypersomniaReviewed'])}).options[0].details[0].pending.length,0);
});

test('lisdexamfetamine is confined to refractory narcolepsy with an explicit specialist limitation',()=>{
  assert.deepEqual(ids(plan({subtype:'hypersomniaNarcolepsy'})),['modafinil']);
  const s=new Set(['refractory','hypersomniaReviewed']);
  const result=plan({subtype:'hypersomniaNarcolepsy',safety:s});
  assert.deepEqual(ids(result),['modafinil','lisdexamfetamine']);
  assert.match(result.options[1].reason,/off-label/);
  assert.ok(result.options[1].details[0].pending.some(text=>text.includes('especializada')));
  for(const cognition of ['alzheimer','lewy','parkinson','ftd','unknown','vascular']) {
    assert.ok(!ids(plan({subtype:'hypersomniaNarcolepsy',cognition,safety:s})).includes('lisdexamfetamine'));
  }
});

test('residual sleepiness in apnea requires PAP review and conflicts with untreated respiratory disease',()=>{
  assert.deepEqual(ids(plan({subtype:'apnea'})),[]);
  const result=plan({subtype:'hypersomniaApnea'});
  assert.deepEqual(ids(result),['modafinil']);
  assert.ok(result.options[0].details[0].pending.some(text=>text.includes('PAP')));
  const safety=new Set(['hypersomniaReviewed','papOptimized']);
  assert.equal(plan({subtype:'hypersomniaApnea',safety}).options[0].details[0].pending.length,0);
  assert.deepEqual(ids(plan({subtype:'hypersomniaApnea',safety,risks:new Set(['respiratory'])})),[]);
});

test('cardiovascular and psychiatric risks remove unsafe options instead of merely changing rank',()=>{
  const safety=new Set(['refractory','hypersomniaReviewed']);
  for(const risk of ['pressure','cardiac','arrhythmia','mania','activePsychosis','maoi','stimulantAbuse']) {
    const result=plan({subtype:'hypersomniaNarcolepsy',safety,risks:new Set([risk])});
    assert.deepEqual(ids(result),[],risk);
    assert.equal(result.excluded.length,2,risk);
  }
  for(const risk of ['qt','seizure','glaucoma','angle','hyperthyroidism','pheochromocytoma']) {
    const result=plan({subtype:'hypersomniaNarcolepsy',safety,risks:new Set([risk])});
    assert.deepEqual(ids(result),['modafinil'],risk);
    assert.ok(result.excluded.some(([id])=>id==='lisdexamfetamine'),risk);
  }
  assert.deepEqual(ids(plan({safety:new Set(['crisis'])})),[]);
});

test('new promoters of wakefulness are not added to insomnia or nonspecific depressive fatigue',()=>{
  for(const overrides of [
    {subtype:'insomniaOnset'},
    {condition:'depression',subtype:conditions.depression[2][0][0],targets:new Set(['fatigue','daytime'])},
  ]) assert.ok(!ids(plan(overrides)).some(id=>['modafinil','lisdexamfetamine'].includes(id)));
  const result=plan({targets:new Set(['appetite','anxiety']),risks:new Set(['kidney','liver'])});
  assert.ok(result.options[0].flags.includes('Pode reduzir apetite'));
  assert.ok(result.options[0].flags.some(flag=>flag.includes('renal')));
  assert.ok(result.options[0].flags.some(flag=>flag.includes('hepática')));
});

test('Brazilian formulations cannot be divided and adult stimulant doses are not presented as validated geriatric schedules',()=>{
  assert.equal(commercialProducts.modafinil.reference,'Stavigile');
  assert.equal(commercialProducts.lisdexamfetamine.reference,'Venvanse');
  for(const id of ['modafinil','lisdexamfetamine']) {
    assert.ok(drugs[id].uses&&drugs[id].adverse&&drugs[id].monitor);
    assert.equal(drugs[id].profile.length,8);
    assert.ok(drugPresentations(id).length>=2);
    for(const form of drugPresentations(id)) {
      assert.equal(doseTotal(form,0.5),null);
      assert.ok(sources[form.ref]);
    }
    assert.ok(monitoringPlan(id).length>=3);
    assert.ok(drugs[id].sources.every(ref=>sources[ref]));
  }
  assert.match(clinicalStart('modafinil',input())[0],/100 mg/);
  assert.match(clinicalStart('lisdexamfetamine',input())[0],/Sem esquema geriátrico validado/);
});

test('interaction checks distinguish contraindicated MAOI combinations and cautions',()=>{
  assert.ok(interactionFindings(['tranylcypromine','lisdexamfetamine']).some(item=>item.kind==='danger'));
  assert.ok(interactionFindings(['tranylcypromine','modafinil']).some(item=>item.kind==='warn'));
  assert.ok(interactionFindings(['sertraline','lisdexamfetamine']).some(item=>item.text.includes('serotoninérgica')));
  assert.ok(interactionFindings(['modafinil','methylphenidate']).some(item=>item.text.includes('estimulante')));
});

test('every hypersomnia path and vulnerability has valid references and complete results',()=>{
  assert.ok(!modeledExclusions('sertraline').flatMap(item=>item.refs).includes('modafinilBr'));
  for(const subtype of ['hypersomnia','hypersomniaIdiopathic','hypersomniaNarcolepsy','hypersomniaApnea']) {
    for(const risk of Object.keys(risks)) {
      const result=plan({subtype,risks:new Set([risk]),safety:new Set(['refractory','hypersomniaReviewed','papOptimized'])});
      assert.ok(result.refs.every(ref=>sources[ref]),subtype+'/'+risk);
      for(const item of result.options) assert.ok(drugs[item.id]&&item.reason&&Array.isArray(item.details));
      for(const [id,reason] of result.excluded) assert.ok(drugs[id]&&reason&&!reason.includes('undefined'));
    }
  }
});
