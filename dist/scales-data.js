const SCALE_DISCLAIMER = 'Aviso: ferramenta de apoio à decisão clínica destinada a médicos. Não substitui o julgamento clínico individualizado, a avaliação presencial nem a bula vigente.';

const ACB_REFERENCES = [
  ['Boustani et al. · Impact of anticholinergics on the aging brain, 2008', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3119477/'],
  ['Aging Brain Care · Anticholinergic Cognitive Burden Scale, atualização 2012', 'https://www.hii.iu.edu/resources/anticholinergic-cognitive-burden-scale.pdf'],
];

const ACB_CATALOG_SCORES = {
  alprazolam:1, aripiprazole:1, bupropion:1, diazepam:1, fluvoxamine:1, haloperidol:1, paliperidone:1, risperidone:1, trazodone:1, venlafaxine:1,
  carbamazepine:2, levomepromazine:2, oxcarbazepine:2,
  amitriptyline:3, chlorpromazine:3, clomipramine:3, clozapine:3, doxepinLow:3, imipramine:3, nortriptyline:3, olanzapine:3, paroxetine:3, quetiapine:3,
};

const ACB_EXTRA_MEDICATIONS = [
  {id:'oxybutynin',name:'Oxibutinina',score:3,aliases:['retemic','incontinencia']},
  {id:'tolterodine',name:'Tolterodina',score:3,aliases:['detrusitol']},
  {id:'solifenacin',name:'Solifenacina',score:3,aliases:['vesicare']},
  {id:'darifenacin',name:'Darifenacina',score:3,aliases:[]},
  {id:'fesoterodine',name:'Fesoterodina',score:3,aliases:['toviaz']},
  {id:'trospium',name:'Tróspio',score:3,aliases:[]},
  {id:'diphenhydramine',name:'Difenidramina',score:3,aliases:['benadryl']},
  {id:'hydroxyzine',name:'Hidroxizina',score:3,aliases:['hixizine','prurido']},
  {id:'promethazine',name:'Prometazina',score:3,aliases:['fenergan']},
  {id:'scopolamine',name:'Escopolamina / hioscina',score:3,aliases:['hioscina','escopolamina']},
  {id:'orphenadrine',name:'Orfenadrina',score:3,aliases:['dorflex']},
  {id:'dimenhydrinate',name:'Dimenidrinato',score:3,aliases:['dramin']},
  {id:'dexchlorpheniramine',name:'Dexclorfeniramina',score:3,aliases:['polaramine','polaramin']},
  {id:'chlorpheniramine',name:'Clorfeniramina',score:3,aliases:[]},
  {id:'biperiden',name:'Biperideno',score:3,aliases:['akineton'],note:'Anticolinérgico antiparkinsoniano de uso comum no Brasil. Não consta da lista original da ACB 2012; pontuado como 3 por analogia com triexifenidil e benzotropina.'},
  {id:'trihexyphenidyl',name:'Triexifenidil',score:3,aliases:['artane']},
  {id:'benztropine',name:'Benzotropina',score:3,aliases:[]},
  {id:'atropine',name:'Atropina',score:3,aliases:[]},
  {id:'hyoscyamine',name:'Hiosciamina',score:3,aliases:[]},
  {id:'dicyclomine',name:'Diciclomina',score:3,aliases:[]},
  {id:'meclizine',name:'Meclizina',score:3,aliases:[]},
  {id:'doxylamine',name:'Doxilamina',score:3,aliases:[]},
  {id:'cyproheptadine',name:'Cipro-heptadina',score:2,aliases:['cobavital']},
  {id:'cyclobenzaprine',name:'Ciclobenzaprina',score:2,aliases:['miosan']},
  {id:'amantadine',name:'Amantadina',score:2,aliases:['mantidan']},
  {id:'meperidine',name:'Meperidina / petidina',score:2,aliases:['dolantina','petidina']},
  {id:'furosemide',name:'Furosemida',score:1,aliases:['lasix']},
  {id:'digoxin',name:'Digoxina',score:1,aliases:[]},
  {id:'prednisone',name:'Prednisona',score:1,aliases:['meticorten']},
  {id:'loperamide',name:'Loperamida',score:1,aliases:['imosec']},
  {id:'codeine',name:'Codeína',score:1,aliases:[]},
  {id:'cetirizine',name:'Cetirizina',score:1,aliases:['zirtec','zyrtec']},
  {id:'loratadine',name:'Loratadina',score:1,aliases:['claritin']},
  {id:'desloratadine',name:'Desloratadina',score:1,aliases:[]},
  {id:'cimetidine',name:'Cimetidina',score:1,aliases:[]},
  {id:'ranitidine',name:'Ranitidina',score:1,aliases:[]},
  {id:'warfarin',name:'Varfarina',score:1,aliases:['marevan','coumadin']},
  {id:'atenolol',name:'Atenolol',score:1,aliases:[]},
  {id:'metoprolol',name:'Metoprolol',score:1,aliases:[]},
  {id:'nifedipine',name:'Nifedipino',score:1,aliases:[]},
  {id:'morphine',name:'Morfina',score:1,aliases:[]},
  {id:'fentanyl',name:'Fentanila',score:1,aliases:[]},
  {id:'hydrocortisone',name:'Hidrocortisona',score:1,aliases:[]},
  {id:'captopril',name:'Captopril',score:1,aliases:[]},
  {id:'chlorthalidone',name:'Clortalidona',score:1,aliases:[]},
  {id:'theophylline',name:'Teofilina',score:1,aliases:[]},
  {id:'colchicine',name:'Colchicina',score:1,aliases:[]},
];

const GDS15_ITEMS = [
  {id:1,text:'Você está basicamente satisfeito com sua vida?',scoreOn:'nao'},
  {id:2,text:'Você deixou muitos de seus interesses e atividades?',scoreOn:'sim'},
  {id:3,text:'Você sente que sua vida está vazia?',scoreOn:'sim'},
  {id:4,text:'Você se aborrece com frequência?',scoreOn:'sim'},
  {id:5,text:'Você se sente de bom humor a maior parte do tempo?',scoreOn:'nao'},
  {id:6,text:'Você tem medo que algum mal vá lhe acontecer?',scoreOn:'sim'},
  {id:7,text:'Você se sente feliz a maior parte do tempo?',scoreOn:'nao'},
  {id:8,text:'Você sente que sua situação não tem saída?',scoreOn:'sim'},
  {id:9,text:'Você prefere ficar em casa a sair e fazer coisas novas?',scoreOn:'sim'},
  {id:10,text:'Você se sente com mais problemas de memória do que a maioria?',scoreOn:'sim'},
  {id:11,text:'Você acha maravilhoso estar vivo?',scoreOn:'nao'},
  {id:12,text:'Você se sente um inútil nas atuais circunstâncias?',scoreOn:'sim'},
  {id:13,text:'Você se sente cheio de energia?',scoreOn:'nao'},
  {id:14,text:'Você acha que sua situação é sem esperanças?',scoreOn:'sim'},
  {id:15,text:'Você sente que a maioria das pessoas está melhor que você?',scoreOn:'sim'},
];

const PHQ9_ITEMS = [
  'Pouco interesse ou pouco prazer em fazer as coisas',
  'Se sentir “para baixo”, deprimido/a ou sem perspectiva',
  'Dificuldade para pegar no sono ou permanecer dormindo, ou dormir mais do que de costume',
  'Se sentir cansado/a ou com pouca energia',
  'Falta de apetite ou comendo demais',
  'Se sentir mal consigo mesmo/a — ou achar que você é um fracasso ou que decepcionou sua família ou você mesmo/a',
  'Dificuldade para se concentrar nas coisas, como ler o jornal ou ver televisão',
  'Lentidão para se movimentar ou falar, a ponto das outras pessoas perceberem? Ou o oposto – estar tão agitado/a ou irrequieto/a que você fica andando de um lado para o outro muito mais do que de costume',
  'Pensar em se ferir de alguma maneira ou que seria melhor estar morto/a',
];
const PHQ9_OPTIONS = [
  [0,'Nenhuma vez'],
  [1,'Vários dias'],
  [2,'Mais da metade dos dias'],
  [3,'Quase todos os dias'],
];
const PHQ9_FUNCTION_OPTIONS = [
  [0,'Nenhuma dificuldade'],
  [1,'Alguma dificuldade'],
  [2,'Muita dificuldade'],
  [3,'Extrema dificuldade'],
];

const CAM_CRITERIA = [
  {id:'acute',title:'Início agudo e curso flutuante',prompt:'Há evidência de mudança aguda do estado mental de base, com flutuação ao longo do dia?'},
  {id:'inattention',title:'Desatenção',prompt:'O paciente teve dificuldade para focar a atenção, distraiu-se facilmente ou teve dificuldade para acompanhar o que estava sendo dito?'},
  {id:'disorganized',title:'Pensamento desorganizado',prompt:'O pensamento estava desorganizado ou incoerente, com conversação dispersiva, irrelevante, fluxo de ideias pouco claro ou ilógico?'},
  {id:'consciousness',title:'Nível de consciência alterado',prompt:'O nível de consciência estava diferente do alerta normal, como vigil, letárgico, em estupor ou coma?'},
];

const NPIQ_DOMAINS = [
  {id:'delusions',name:'Delírios',prompt:'Acredita em coisas que não são reais, como estar sendo roubado ou que outras pessoas não são quem dizem ser?',bpsd:'psychosis'},
  {id:'hallucinations',name:'Alucinações',prompt:'Vê, ouve ou percebe coisas que outras pessoas não percebem?',bpsd:'psychosis'},
  {id:'agitation',name:'Agitação/Agressividade',prompt:'Resiste à ajuda, fica irritadiço, grita ou tenta ferir alguém?',bpsd:'agitation'},
  {id:'depression',name:'Depressão/Disforia',prompt:'Parece triste, chora, diz que está deprimido ou sem esperança?',bpsd:'agitation'},
  {id:'anxiety',name:'Ansiedade',prompt:'Fica nervoso, preocupado ou com medo de ficar sozinho?',bpsd:'agitation'},
  {id:'euphoria',name:'Euforia/Elação',prompt:'Parece excessivamente alegre ou eufórico sem motivo aparente?',bpsd:'disinhibition'},
  {id:'apathy',name:'Apatia/Indiferença',prompt:'Perdeu o interesse pelo mundo, pelas atividades ou pelas pessoas ao redor?',bpsd:'apathy'},
  {id:'disinhibition',name:'Desinibição',prompt:'Age de forma impulsiva, fala com estranhos como se os conhecesse ou faz comentários inadequados?',bpsd:'disinhibition'},
  {id:'irritability',name:'Irritabilidade/Labilidade',prompt:'Fica impaciente, irritado ou muda de humor com facilidade?',bpsd:'agitation'},
  {id:'motor',name:'Comportamento motor aberrante',prompt:'Anda sem rumo, repete movimentos ou mexe em objetos sem finalidade?',bpsd:'agitation'},
  {id:'sleep',name:'Comportamentos noturnos/Sono',prompt:'Acorda o cuidador, levanta-se à noite ou troca o dia pela noite?',bpsd:'agitation'},
  {id:'appetite',name:'Apetite e alterações alimentares',prompt:'Mudou o apetite, o peso ou o tipo de alimento preferido?',bpsd:'apathy'},
];
const NPIQ_SEVERITY = [[1,'Leve'],[2,'Moderada'],[3,'Acentuada']];
const NPIQ_DISTRESS = [[0,'Nenhum'],[1,'Mínimo'],[2,'Leve'],[3,'Moderado'],[4,'Grave'],[5,'Extremo']];

const SCALE_TOOLS = [
  {id:'acb',label:'Carga Anticolinérgica (ACB)',short:'ACB'},
  {id:'gds15',label:'GDS-15',short:'GDS-15',detail:'Depressão geriátrica'},
  {id:'phq9',label:'PHQ-9',short:'PHQ-9',detail:'Rastreio e gravidade de depressão'},
  {id:'cam',label:'CAM',short:'CAM',detail:'Delirium'},
  {id:'npiq',label:'NPI-Q',short:'NPI-Q',detail:'Sintomas neuropsiquiátricos em demência'},
];

function normalizeScaleText(value) {
  return String(value??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
}

function acbMedicationCatalog() {
  const catalog = typeof drugs==='undefined' ? {} : drugs;
  const fromCatalog = Object.keys(ACB_CATALOG_SCORES).concat(Object.keys(catalog).filter(id=>!(id in ACB_CATALOG_SCORES))).map(id=>{
    const drug=catalog[id];
    return {
      id,
      catalogId:drug?id:'',
      name:drug?.name??id,
      group:drug?.group??'Catálogo PsicoGeriatria',
      score:ACB_CATALOG_SCORES[id]??0,
      aliases:[],
      source:'catalog',
    };
  });
  const extras=ACB_EXTRA_MEDICATIONS.map(item=>({
    id:item.id,
    catalogId:'',
    name:item.name,
    group:'Uso clínico frequente em idosos',
    score:item.score,
    aliases:item.aliases??[],
    note:item.note??'',
    source:'extra',
  }));
  const seen=new Set(fromCatalog.map(item=>item.id));
  return [...fromCatalog,...extras.filter(item=>!seen.has(item.id))];
}

function findAcbMedication(id) {
  return acbMedicationCatalog().find(item=>item.id===id)??null;
}

function searchAcbMedications(query='',{score=null,catalogOnly=false}={}) {
  const needle=normalizeScaleText(query);
  return acbMedicationCatalog().filter(item=>{
    if(catalogOnly && item.source!=='catalog') return false;
    if(score!==null && item.score!==score) return false;
    if(!needle) return true;
    const haystack=normalizeScaleText([item.name,item.group,...item.aliases,item.id].join(' '));
    return haystack.includes(needle);
  }).sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
}

function scoreACB(selectedIds=[]) {
  const unique=[...new Set(selectedIds)];
  const items=unique.map(findAcbMedication).filter(Boolean);
  const total=items.reduce((sum,item)=>sum+item.score,0);
  const scored=items.filter(item=>item.score>0);
  let tier='none', label='Sem carga anticolinérgica relevante identificada.', alert=false;
  if(total>=3) {
    tier='high';
    alert=true;
    label='Carga anticolinérgica clinicamente significativa — alto risco de declínio cognitivo, delirium, quedas, constipação, boca seca e retenção urinária; revisar prescrição e considerar substituição/desprescrição.';
  } else if(total>=1) {
    tier='low';
    label='Carga leve/moderada — monitorar sintomas anticolinérgicos e evitar somar novos fármacos.';
  }
  return {total,tier,label,alert,items,scored,count:items.length};
}

function acbSummary(selectedIds=[]) {
  const result=scoreACB(selectedIds);
  const lines=['PsicoGeriatria — Carga Anticolinérgica (ACB)',''];
  if(!result.items.length) lines.push('Nenhum medicamento selecionado.');
  else {
    lines.push('Medicamentos:');
    result.items.forEach(item=>lines.push(`- ${item.name}: ACB ${item.score}`));
  }
  lines.push('',`Escore ACB total: ${result.total}`,`Interpretação: ${result.label}`,'','Fonte: ACB (Boustani et al. / Campbell et al.; atualização Aging Brain Care 2012).',SCALE_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function gds15ItemScore(item,answer) {
  if(answer!=='sim' && answer!=='nao') return null;
  return item.scoreOn===answer?1:0;
}

function scoreGDS15(answers={}) {
  const scored=GDS15_ITEMS.map(item=>({...item,answer:answers[item.id]??'',points:gds15ItemScore(item,answers[item.id])}));
  const complete=scored.every(item=>item.points!==null);
  const total=scored.reduce((sum,item)=>sum+(item.points??0),0);
  let band='incomplete', label='Responda os 15 itens para interpretar o escore.';
  if(complete) {
    if(total<=4) { band='normal'; label='0–4: normal / sem indício de depressão.'; }
    else if(total<=8) { band='mild'; label='5–8: sintomas depressivos leves.'; }
    else if(total<=11) { band='moderate'; label='9–11: sintomas depressivos moderados.'; }
    else { band='severe'; label='12–15: sintomas depressivos graves.'; }
  }
  const screeningPositive=complete && total>=6;
  return {total,complete,band,label,screeningPositive,answered:scored.filter(item=>item.points!==null).length,items:scored};
}

function gds15Summary(answers={}) {
  const result=scoreGDS15(answers);
  const lines=['PsicoGeriatria — GDS-15 (Escala de Depressão Geriátrica)',''];
  result.items.forEach(item=>{
    const answer=item.answer==='sim'?'Sim':item.answer==='nao'?'Não':'não respondido';
    lines.push(`${item.id}. ${item.text} ${answer}${item.points===null?'':` (${item.points})`}`);
  });
  lines.push('',`Escore: ${result.complete?result.total:`parcial ${result.total} (${result.answered}/15)`}/15`);
  if(result.complete) {
    lines.push(`Interpretação: ${result.label}`);
    lines.push(result.screeningPositive
      ? 'Rastreio brasileiro: escore ≥ 6 (corte 5/6) sugere caso de depressão e pede avaliação clínica.'
      : 'Rastreio brasileiro: corte 5/6; escore ≤ 5 permanece abaixo do ponto de melhor equilíbrio na validação de Almeida & Almeida.');
  }
  lines.push('','Fonte: Yesavage / Sheikh; validação brasileira Almeida & Almeida, 1999.',SCALE_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function scorePHQ9(answers={},functional=null) {
  const items=PHQ9_ITEMS.map((text,index)=>{
    const value=answers[index+1];
    const points=Number.isInteger(value)&&value>=0&&value<=3?value:null;
    return {id:index+1,text,points};
  });
  const complete=items.every(item=>item.points!==null);
  const total=items.reduce((sum,item)=>sum+(item.points??0),0);
  let band='incomplete', label='Responda os 9 itens para interpretar o escore.';
  if(complete) {
    if(total<=4) { band='minimal'; label='0–4: sintomas mínimos.'; }
    else if(total<=9) { band='mild'; label='5–9: depressão leve.'; }
    else if(total<=14) { band='moderate'; label='10–14: depressão moderada.'; }
    else if(total<=19) { band='modsevere'; label='15–19: depressão moderadamente grave.'; }
    else { band='severe'; label='20–27: depressão grave.'; }
  }
  const item9=items[8].points;
  const safetyAlert=item9!==null && item9>=1;
  const functionalValue=Number.isInteger(functional)&&functional>=0&&functional<=3?functional:null;
  const functionalLabel=functionalValue===null?'':PHQ9_FUNCTION_OPTIONS.find(([id])=>id===functionalValue)?.[1]??'';
  return {total,complete,band,label,item9,safetyAlert,functional:functionalValue,functionalLabel,answered:items.filter(item=>item.points!==null).length,items};
}

function phq9Summary(answers={},functional=null) {
  const result=scorePHQ9(answers,functional);
  const lines=['PsicoGeriatria — PHQ-9 (Patient Health Questionnaire-9)','Últimas 2 semanas.',''];
  result.items.forEach(item=>{
    const option=PHQ9_OPTIONS.find(([id])=>id===item.points);
    lines.push(`${item.id}. ${item.text} ${option?`${option[1]} (${item.points})`:'não respondido'}`);
  });
  lines.push('',`Escore: ${result.complete?result.total:`parcial ${result.total} (${result.answered}/9)`}/27`);
  if(result.complete) lines.push(`Interpretação: ${result.label}`);
  if(result.safetyAlert) lines.push('ALERTA DE SEGURANÇA: o item 9 foi ≥ 1. Realizar imediatamente avaliação de risco de suicídio.');
  lines.push(`Item 10 (impacto funcional): ${result.functionalLabel||'não informado'}`);
  lines.push('','Fonte: Kroenke et al.; versão brasileira e validação Santos et al.',SCALE_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function scoreCAM(answers={}) {
  const flags={
    acute:answers.acute===true,
    inattention:answers.inattention===true,
    disorganized:answers.disorganized===true,
    consciousness:answers.consciousness===true,
  };
  const complete=['acute','inattention','disorganized','consciousness'].every(id=>answers[id]===true||answers[id]===false);
  const positive=flags.acute && flags.inattention && (flags.disorganized || flags.consciousness);
  return {
    ...flags,
    complete,
    positive,
    label: !complete ? 'Marque os 4 critérios para aplicar o algoritmo do CAM.'
      : positive ? 'Delirium provável: critérios 1 e 2 presentes, com pensamento desorganizado e/ou nível de consciência alterado.'
      : 'CAM negativo para delirium pelos critérios preenchidos.',
  };
}

function camSummary(answers={}) {
  const result=scoreCAM(answers);
  const yn=(value)=>value===true?'Sim':value===false?'Não':'não respondido';
  const lines=['PsicoGeriatria — CAM (Confusion Assessment Method)',''];
  CAM_CRITERIA.forEach((criterion,index)=>lines.push(`${index+1}. ${criterion.title}: ${yn(answers[criterion.id])}`));
  lines.push('',`Algoritmo: (1) E (2) E [(3) OU (4)]`,`Resultado: ${result.label}`);
  if(result.positive) lines.push('Priorizar causas médicas agudas (infecção, distúrbio hidroeletrolítico, dor, retenção urinária, fecaloma, hipóxia) e fármacos iatrogênicos/anticolinérgicos.');
  lines.push('','Fonte: Inouye et al.; validação brasileira Fabbri et al., 2001.',SCALE_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function scoreNPIQ(answers={}) {
  const domains=NPIQ_DOMAINS.map(domain=>{
    const entry=answers[domain.id]??{};
    const present=entry.present===true;
    const severity=present && [1,2,3].includes(entry.severity)?entry.severity:present?null:0;
    const distress=present && [0,1,2,3,4,5].includes(entry.distress)?entry.distress:present?null:0;
    return {...domain,present,severity,distress,complete:!present || (severity!==null && distress!==null)};
  });
  const present=domains.filter(domain=>domain.present);
  const complete=domains.every(domain=>domain.complete) && NPIQ_DOMAINS.every(domain=>answers[domain.id]?.present===true||answers[domain.id]?.present===false);
  const severityTotal=present.reduce((sum,domain)=>sum+(domain.severity??0),0);
  const distressTotal=present.reduce((sum,domain)=>sum+(domain.distress??0),0);
  const predominant=[...present].sort((a,b)=>(b.severity??0)-(a.severity??0) || (b.distress??0)-(a.distress??0) || a.name.localeCompare(b.name,'pt-BR')).slice(0,3);
  return {
    domains,present,complete,
    presentCount:present.length,
    severityTotal,distressTotal,predominant,
    high:present.length>0 && (severityTotal>=6 || present.some(domain=>(domain.severity??0)>=2) || distressTotal>=8),
  };
}

function npiqSummary(answers={}) {
  const result=scoreNPIQ(answers);
  const lines=['PsicoGeriatria — NPI-Q (Neuropsychiatric Inventory Questionnaire)',''];
  result.domains.forEach(domain=>{
    if(answers[domain.id]?.present===false) lines.push(`- ${domain.name}: ausente`);
    else if(!domain.present) lines.push(`- ${domain.name}: não respondido`);
    else lines.push(`- ${domain.name}: presente · gravidade ${domain.severity??'—'} · desgaste ${domain.distress??'—'}`);
  });
  lines.push('',`Domínios presentes: ${result.presentCount}/12`,`Gravidade total: ${result.severityTotal}/36`,`Desgaste do cuidador: ${result.distressTotal}/60`);
  if(result.predominant.length) lines.push(`Domínios predominantes: ${result.predominant.map(domain=>domain.name).join('; ')}`);
  lines.push('','Fonte: Kaufer et al.; validação brasileira Camozzato et al.',SCALE_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function scaleScenarioPreset(kind,payload={}) {
  if(kind==='gds15') {
    const result=scoreGDS15(payload.answers??payload);
    if(!result.complete || result.total<5) return null;
    return {condition:'depression',cognition:'preserved',subtype:result.total>=9?'episode':'unclear',targets:[],risks:[],safety:[]};
  }
  if(kind==='phq9') {
    const result=scorePHQ9(payload.answers??payload,payload.functional??null);
    if(result.safetyAlert) return {condition:'depression',cognition:'preserved',subtype:'episode',targets:[],risks:[],safety:['crisis']};
    if(!result.complete || result.total<5) return null;
    return {condition:'depression',cognition:'preserved',subtype:result.total>=10?'episode':'unclear',targets:[],risks:[],safety:[]};
  }
  if(kind==='cam') {
    const result=scoreCAM(payload.answers??payload);
    if(!result.positive) return null;
    return {condition:'reference',cognition:'preserved',subtype:'delirium',targets:[],risks:[],safety:[]};
  }
  if(kind==='npiq') {
    const result=scoreNPIQ(payload.answers??payload);
    if(!result.presentCount) return null;
    const top=result.predominant[0];
    return {condition:'bpsd',cognition:'alzheimer',subtype:top?.bpsd??'agitation',targets:[],risks:[],safety:[],behaviors:result.present.map(domain=>domain.bpsd).filter((id,index,list)=>list.indexOf(id)===index && id!==(top?.bpsd??'agitation'))};
  }
  if(kind==='acb') {
    const result=scoreACB(payload.selectedIds??payload);
    if(!result.alert) return null;
    return {condition:'cognitive',cognition:'mci',subtype:'',targets:[],risks:['poly','falls'],safety:[]};
  }
  return null;
}
