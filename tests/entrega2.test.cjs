const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const site=vm.createContext();
for(const [,name] of html.matchAll(/<script src="([^"]+)"/g)) {
  if(name==='app.js') break;
  vm.runInContext(readFileSync(path.join(dist,name),'utf8'),site,{filename:name});
}
const api=vm.runInContext(`({
  drugs,acbMedicationCatalog,searchAcbMedications,scoreACB,acbSummary,
  GDS15_ITEMS,scoreGDS15,gds15Summary,scorePHQ9,phq9Summary,
  scoreCAM,camSummary,scoreNPIQ,npiqSummary,scaleScenarioPreset,SCALE_TOOLS
})`,site);

test('Escalas tab, assets and service worker cache include Entrega 2 files',()=>{
  assert.match(html,/data-tab="escalas"/);
  assert.match(html,/id="escalas"/);
  assert.match(html,/<h1>Escalas<span>/);
  assert.match(html,/scales-data\.js/);
  assert.match(html,/scales\.js/);
  assert.match(html,/scales\.css/);
  assert.equal(existsSync(path.join(dist,'scales-data.js')),true);
  assert.equal(existsSync(path.join(dist,'scales.js')),true);
  assert.equal(existsSync(path.join(dist,'scales.css')),true);
  const sw=readFileSync(path.join(dist,'sw.js'),'utf8');
  assert.match(sw,/psicogeri-v10/);
  assert.match(sw,/\.\/scales-data\.js/);
  assert.match(sw,/\.\/scales\.js/);
  assert.match(sw,/\.\/scales\.css/);
  assert.deepEqual(Array.from(api.SCALE_TOOLS,item=>item.id),['acb','gds15','phq9','cam','npiq']);
});

test('ACB scores catalog psychotropics, extra geriatric drugs, ACB 0 search hits and the ≥ 3 alert',()=>{
  assert.equal(Object.keys(api.drugs).length,69);
  const catalog=api.acbMedicationCatalog();
  for(const id of Object.keys(api.drugs)) {
    const item=catalog.find(entry=>entry.id===id);
    assert.ok(item,id);
    assert.equal(typeof item.score,'number');
  }
  assert.equal(api.scoreACB(['amitriptyline']).total,3);
  assert.equal(api.scoreACB(['amitriptyline']).alert,true);
  assert.equal(api.scoreACB(['paroxetine','trazodone']).total,4);
  assert.equal(api.scoreACB(['trazodone','haloperidol']).total,2);
  assert.equal(api.scoreACB(['trazodone','haloperidol']).alert,false);
  assert.equal(api.scoreACB(['levomepromazine']).total,2);
  assert.equal(api.scoreACB(['oxybutynin']).items[0].score,3);
  assert.equal(api.scoreACB(['sertraline']).total,0);
  assert.equal(api.scoreACB([]).total,0);
  assert.match(api.scoreACB([]).label,/Sem carga anticolinérgica relevante/);
  assert.match(api.scoreACB(['quetiapine']).label,/clinicamente significativa/);
  const sertraline=api.searchAcbMedications('sertralina');
  assert.ok(sertraline.some(item=>item.id==='sertraline'&&item.score===0));
  const oxy=api.searchAcbMedications('oxibutinina');
  assert.ok(oxy.some(item=>item.id==='oxybutynin'&&item.score===3));
  const summary=api.acbSummary(['amitriptyline','furosemide']);
  assert.match(summary,/Carga Anticolinérgica/);
  assert.match(summary,/Amitriptilina: ACB 3/);
  assert.match(summary,/Furosemida: ACB 1/);
  assert.match(summary,/Escore ACB total: 4/);
  assert.match(summary,/Aviso: ferramenta de apoio/);
});

test('GDS-15 reverse-scores items 1, 5, 7, 11 and 13 and applies severity bands',()=>{
  assert.deepEqual(Array.from(api.GDS15_ITEMS.filter(item=>item.scoreOn==='nao'),item=>item.id),[1,5,7,11,13]);
  const allNo=Object.fromEntries(api.GDS15_ITEMS.map(item=>[item.id,'nao']));
  const allYes=Object.fromEntries(api.GDS15_ITEMS.map(item=>[item.id,'sim']));
  assert.equal(api.scoreGDS15(allNo).total,5);
  assert.equal(api.scoreGDS15(allYes).total,10);
  const none={1:'sim',2:'nao',3:'nao',4:'nao',5:'sim',6:'nao',7:'sim',8:'nao',9:'nao',10:'nao',11:'sim',12:'nao',13:'sim',14:'nao',15:'nao'};
  assert.equal(api.scoreGDS15(none).total,0);
  assert.equal(api.scoreGDS15(none).band,'normal');
  const mild={...none,2:'sim',3:'sim',4:'sim',6:'sim',8:'sim'};
  assert.equal(api.scoreGDS15(mild).total,5);
  assert.equal(api.scoreGDS15(mild).band,'mild');
  assert.equal(api.scoreGDS15(mild).screeningPositive,false);
  const cutoff={...mild,9:'sim'};
  assert.equal(api.scoreGDS15(cutoff).total,6);
  assert.equal(api.scoreGDS15(cutoff).screeningPositive,true);
  const moderate={...cutoff,10:'sim',12:'sim',14:'sim'};
  assert.equal(api.scoreGDS15(moderate).total,9);
  assert.equal(api.scoreGDS15(moderate).band,'moderate');
  const severe=Object.fromEntries(api.GDS15_ITEMS.map(item=>[item.id,item.scoreOn]));
  assert.equal(api.scoreGDS15(severe).total,15);
  assert.equal(api.scoreGDS15(severe).band,'severe');
  const summary=api.gds15Summary(cutoff);
  assert.match(summary,/GDS-15/);
  assert.match(summary,/Escore: 6\/15/);
  assert.match(summary,/corte 5\/6/);
  assert.match(summary,/Almeida & Almeida/);
  assert.equal(api.scaleScenarioPreset('gds15',{answers:cutoff}).condition,'depression');
});

test('PHQ-9 totals, severity bands, item-9 safety alert and functional item stay accurate',()=>{
  const zeros=Object.fromEntries([1,2,3,4,5,6,7,8,9].map(id=>[id,0]));
  assert.equal(api.scorePHQ9(zeros).total,0);
  assert.equal(api.scorePHQ9(zeros).band,'minimal');
  assert.equal(api.scorePHQ9({...zeros,1:1,2:1,3:1,4:1,5:1}).band,'mild');
  assert.equal(api.scorePHQ9({...zeros,1:2,2:2,3:2,4:2,5:2}).total,10);
  assert.equal(api.scorePHQ9({...zeros,1:2,2:2,3:2,4:2,5:2}).band,'moderate');
  const high={1:3,2:3,3:3,4:3,5:3,6:2,7:2,8:2,9:0};
  assert.equal(api.scorePHQ9(high).total,21);
  assert.equal(api.scorePHQ9(high).band,'severe');
  const item9={...zeros,9:1};
  const flagged=api.scorePHQ9(item9,2);
  assert.equal(flagged.total,1);
  assert.equal(flagged.safetyAlert,true);
  assert.equal(api.scorePHQ9(zeros).safetyAlert,false);
  const summary=api.phq9Summary(item9,2);
  assert.match(summary,/PHQ-9/);
  assert.match(summary,/ALERTA DE SEGURANÇA/);
  assert.match(summary,/Item 10 \(impacto funcional\): Muita dificuldade/);
  assert.match(summary,/Kroenke/);
  const preset=api.scaleScenarioPreset('phq9',{answers:item9,functional:2});
  assert.equal(preset.condition,'depression');
  assert.ok(preset.safety.includes('crisis'));
});

test('CAM diagnostic algorithm matches the full truth table',()=>{
  const keys=['acute','inattention','disorganized','consciousness'];
  for(let mask=0;mask<16;mask++) {
    const answers=Object.fromEntries(keys.map((key,index)=>[key,Boolean(mask&(1<<index))]));
    const expected=answers.acute && answers.inattention && (answers.disorganized || answers.consciousness);
    const result=api.scoreCAM(answers);
    assert.equal(result.complete,true);
    assert.equal(result.positive,expected,JSON.stringify(answers));
  }
  const positive={acute:true,inattention:true,disorganized:false,consciousness:true};
  assert.match(api.scoreCAM(positive).label,/Delirium provável/);
  const summary=api.camSummary(positive);
  assert.match(summary,/CAM/);
  assert.match(summary,/Resultado: Delirium provável/);
  assert.match(summary,/infecção/);
  assert.equal(api.scaleScenarioPreset('cam',{answers:positive}).subtype,'delirium');
  assert.equal(api.scaleScenarioPreset('cam',{answers:{acute:true,inattention:true,disorganized:false,consciousness:false}}),null);
});

test('NPI-Q aggregates severity 0–36 and caregiver distress 0–60',()=>{
  const empty=api.scoreNPIQ({});
  assert.equal(empty.severityTotal,0);
  assert.equal(empty.distressTotal,0);
  const answers={
    delusions:{present:true,severity:3,distress:5},
    hallucinations:{present:true,severity:2,distress:4},
    agitation:{present:true,severity:1,distress:1},
    depression:{present:false},
    anxiety:{present:false},
    euphoria:{present:false},
    apathy:{present:false},
    disinhibition:{present:false},
    irritability:{present:false},
    motor:{present:false},
    sleep:{present:false},
    appetite:{present:false},
  };
  const result=api.scoreNPIQ(answers);
  assert.equal(result.presentCount,3);
  assert.equal(result.severityTotal,6);
  assert.equal(result.distressTotal,10);
  assert.equal(result.predominant[0].id,'delusions');
  const max=Object.fromEntries(['delusions','hallucinations','agitation','depression','anxiety','euphoria','apathy','disinhibition','irritability','motor','sleep','appetite'].map(id=>[id,{present:true,severity:3,distress:5}]));
  const ceiling=api.scoreNPIQ(max);
  assert.equal(ceiling.severityTotal,36);
  assert.equal(ceiling.distressTotal,60);
  const summary=api.npiqSummary(answers);
  assert.match(summary,/NPI-Q/);
  assert.match(summary,/Gravidade total: 6\/36/);
  assert.match(summary,/Desgaste do cuidador: 10\/60/);
  assert.match(summary,/Delírios/);
  assert.equal(api.scaleScenarioPreset('npiq',{answers}).condition,'bpsd');
});

test('copyable summaries exist for every scale and the UI exposes copy, clear and live scoring hooks',()=>{
  assert.match(api.acbSummary(['olanzapine']),/Olanzapina: ACB 3/);
  assert.match(api.gds15Summary({}),/GDS-15/);
  assert.match(api.phq9Summary({}),/PHQ-9/);
  assert.match(api.camSummary({}),/CAM/);
  assert.match(api.npiqSummary({}),/NPI-Q/);
  const ui=readFileSync(path.join(dist,'scales.js'),'utf8');
  assert.match(ui,/Copiar resultado/);
  assert.match(ui,/Resultado copiado!/);
  assert.match(ui,/data-scale-clear/);
  assert.match(ui,/Abrir Cenário/);
  const css=readFileSync(path.join(dist,'scales.css'),'utf8');
  assert.match(css,/min-height:44px/);
  assert.match(css,/\.scale-med-list\{[^}]*grid-auto-rows:max-content/);
  assert.match(css,/\.scale-med\{[^}]*min-height:max\(44px,min-content\)/);
  assert.match(css,/\.scale-med\{[^}]*padding:12px 14px/);
  assert.match(css,/\.scale-med\{[^}]*align-items:center/);
  assert.match(css,/\.scale-med input\{[^}]*margin:0/);
  assert.match(css,/\.scale-med small\{[^}]*overflow-wrap:anywhere/);
});
