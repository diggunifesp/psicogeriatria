const switchGuideModes = {
  antidepressant:{
    eyebrow:'TROCA DE ANTIDEPRESSIVOS', from:'Antidepressivo atual', to:'Antidepressivo de destino',
    hint:'Escolha entre trocar e suspender um antidepressivo.', table:'psyNetAd',
  },
  antipsychotic:{
    eyebrow:'TROCA DE ANTIPSICÓTICOS', from:'Antipsicótico atual', to:'Antipsicótico de destino',
    hint:'Consulte trocas entre formulações orais.', table:'psyNetAP',
  },
  mood:{
    eyebrow:'COMBINAÇÃO DE ESTABILIZADORES DE HUMOR', from:'Tratamento atual', to:'Medicamento a adicionar',
    heading:'Escolha a combinação', prompt:'Selecione o tratamento atual e o medicamento a adicionar.',
    hint:'Selecione primeiro o medicamento que já está em uso.', table:'psyNetMood',
  },
};

const switchGuideOperations = {
  switch:{heading:'Escolha o par', button:'Ver orientação', prompt:'Selecione o medicamento atual e o de destino.'},
  stop:{heading:'Escolha o antidepressivo', button:'Ver orientação de suspensão', prompt:'Selecione o antidepressivo a suspender.'},
};

const switchGuideCatalog = {
  antidepressant:[...psychiatrienetAntidepressants,'desvenlafaxine'],
  antipsychotic:[...Object.keys(psychiatrienetAntipsychotics),'chlorpromazine','levomepromazine'],
  mood:[...Object.keys(psychiatrienetMood),'oxcarbazepine'],
};

const switchGuideAdditionalNames = {topiramate:'Topiramato'};
const switchGuideName = (id) => drugs[id]?.name ?? switchGuideAdditionalNames[id] ?? id;
const switchGuideChoice = (ids) => ids.filter(id=>drugs[id]||switchGuideAdditionalNames[id]).map(id=>[id,switchGuideName(id)]).sort((a,b)=>a[1].localeCompare(b[1],'pt-BR'));
const switchGuideModeForDrug = (id) => Object.keys(switchGuideCatalog).find(mode=>switchGuideCatalog[mode].includes(id));

const switchProtocolDifferences = {
  'fluvoxamine-agomelatine':['A bula de Valdoxan contraindica a sobreposição com fluvoxamina. O NHS SPS recomenda suspender a fluvoxamina e aguardar 4 dias antes de iniciar agomelatina.','doseAgomelatine','spsSSRI'],
  'fluoxetine-clomipramine':['O NHS SPS recomenda reduzir a fluoxetina a 20 mg/dia, suspender e aguardar 14 a 21 dias antes de iniciar clomipramina em dose baixa. O roteiro da fonte usa um intervalo menor.','spsSSRI'],
  'bupropion-tranylcypromine':['A bula do FDA para Wellbutrin XL orienta aguardar pelo menos 14 dias após suspender a bupropiona antes de iniciar um IMAO.','doseBupropionFDA'],
  'tranylcypromine-bupropion':['A bula de Wellbutrin XL contraindica bupropiona nos 14 dias seguintes à suspensão do IMAO. O roteiro da fonte usa um intervalo menor.','doseBupropionXL'],
  'tranylcypromine-mirtazapine':['A bula de Remeron Soltab exige duas semanas entre a última dose do IMAO e o início da mirtazapina.','doseRemeron'],
  'mirtazapine-tranylcypromine':['A bula de Remeron Soltab orienta aguardar cerca de duas semanas após suspender mirtazapina antes de iniciar o IMAO.','doseRemeron'],
  'venlafaxine-tranylcypromine':['A bula de Efexor XR orienta um intervalo mínimo de 7 dias após suspender a venlafaxina. A fonte propõe 5 dias.','doseVenlafaxine'],
  'trazodone-tranylcypromine':['A bula americana de trazodona orienta aguardar pelo menos 14 dias após a suspensão antes de iniciar um IMAO. O roteiro da fonte usa um intervalo menor.','doseTrazodoneUS'],
  'tranylcypromine-nortriptyline':['O NHS SPS orienta aguardar 14 dias após suspender o IMAO antes de iniciar o tricíclico em dose baixa.','spsMAOI'],
};

function buildSwitchReview(protocol, from, to) {
  const direct=protocol.stop[0]==='Dia 1 · Suspender.';
  const actions=[
    guideAction(direct?'stop':'down',(direct?'Suspender ':'Reduzir e suspender ')+switchGuideName(from),protocol.stop),
    guideAction('start','Introduzir '+switchGuideName(to),protocol.start),
  ];
  return {actions,cautions:protocol.caution??[],reviewedOn:'18/11/2026',kind:'info'};
}

function sourceSwitchReview(protocol, from, to, detail) {
  const review=buildSwitchReview(protocol,from,to);
  const difference=switchProtocolDifferences[detail];
  if(difference) {
    const [notice,...refs]=difference;
    return {...review,kind:'danger',notice,refs,referenceOnly:true};
  }
  if(from==='tranylcypromine' || to==='tranylcypromine') {
    review.kind='warn';
    review.notice='Troca com IMAO. Confira nas bulas dos dois medicamentos o intervalo entre a última dose e o início do novo fármaco. Essa troca requer revisão especializada.';
    review.refs=['doseParnate'];
  } else if(from==='clozapine' || to==='clozapine') {
    review.kind='warn';
    review.notice='A troca com clozapina exige acompanhamento especializado. Ao introduzir clozapina, consulte o protocolo de monitorização hematológica.';
    review.refs=['pcdtCloz'];
  }
  return review;
}

const desvenlafaxineFormulations='As apresentações brasileiras consultadas são de 50 e 100 mg de liberação prolongada. Use os comprimidos inteiros e ajuste a dose à função renal.';
const desvenlafaxineUsualStart='Iniciar desvenlafaxina com 50 mg/dia, dose inicial usual da bula.';
const desvenlafaxineTaper=[
  'Reduzir gradualmente a desvenlafaxina, em etapas viáveis com comprimidos inteiros. Se estiver usando 100 mg/dia, a redução para 50 mg/dia é um exemplo de etapa possível.',
  'Na menor apresentação, individualizar a retirada conforme tempo de uso e sintomas. Definir a data de suspensão antes de programar as etapas que dependem dela.',
];

function toDesvenlafaxine(protocol, from) {
  if(from==='tranylcypromine') return {
    stop:protocol.stop,
    start:[
      'Após suspender a tranilcipromina · Aguardar pelo menos 14 dias completos.',
      'Após esse intervalo · '+desvenlafaxineUsualStart,
    ],
    caution:['A sobreposição com IMAO é contraindicada.'],
  };
  if(from==='fluoxetine') return {
    stop:['Antes de suspender · Se estiver acima de 20 mg/dia, reduzir gradualmente até essa dose.','Dia 1 · Suspender fluoxetina.'],
    start:['Após a última dose · Aguardar 4 a 7 dias e avaliar a persistência de interações.','Após esse intervalo · '+desvenlafaxineUsualStart],
    caution:['A fluoxetina e seu metabólito ativo podem interagir com outros medicamentos por várias semanas.'],
  };
  if(['agomelatine','bupropion'].includes(from)) return {
    stop:protocol.stop,
    start:['Dia 1, após suspender o medicamento atual · '+desvenlafaxineUsualStart],
  };
  if(from==='venlafaxine') return {
    stop:['Reduzir a venlafaxina gradualmente quando necessário para limitar sintomas de retirada. Suspender antes de introduzir desvenlafaxina.'],
    start:['Após a última dose de venlafaxina · Em uma troca sequencial, usar a dose inicial usual de desvenlafaxina de 50 mg/dia no dia seguinte.'],
    caution:['Evitar o uso concomitante de venlafaxina e desvenlafaxina.'],
  };
  // Os roteiros com meia dose-alvo foram adaptados para início após a retirada.
  // Metade de 50 mg não pode ser obtida partindo o comprimido de liberação prolongada.
  const afterDayEight=protocol.stop.includes('Dia 8 · Suspender.');
  return {
    stop:protocol.stop,
    start:[(afterDayEight?'Dia 9, após suspender o medicamento atual':'Com o medicamento atual suspenso')+' · '+desvenlafaxineUsualStart],
    caution:['O início foi situado após a retirada para usar a apresentação inteira de 50 mg sem sobreposição.'],
  };
}

function fromDesvenlafaxine(protocol, to) {
  if(to==='tranylcypromine') return {
    stop:desvenlafaxineTaper,
    start:[
      'Após suspender a desvenlafaxina · Aguardar pelo menos 7 dias completos antes de introduzir o IMAO.',
      'Após esse intervalo · O roteiro análogo começa com 20 mg/dia de tranilcipromina durante uma semana e reavalia a dose em seguida.',
    ],
    caution:['A sobreposição com IMAO é contraindicada.'],
  };
  if(to==='venlafaxine') return {
    stop:desvenlafaxineTaper,
    start:['No dia seguinte à suspensão · Introduzir venlafaxina de liberação prolongada. Para depressão, a dose inicial usual da bula é 75 mg/dia. Individualizar conforme tolerância e função renal.'],
    caution:['Evitar o uso concomitante de venlafaxina e desvenlafaxina.'],
  };
  if(protocol.stop.includes('Dia 1 · Reduzir para 50% da dose original.')) return {
    stop:[
      'Dia 1 · Quando viável com comprimidos inteiros, reduzir para 50% da dose atual. Por exemplo, passar de 100 para 50 mg/dia.',
      'Dia 8 · Suspender se a etapa anterior foi bem tolerada.',
      'Se a dose atual for 50 mg/dia, individualizar o desmame e o início do destino antes de aplicar as datas deste roteiro.',
    ],
    start:protocol.start,
    caution:protocol.caution,
  };
  const introduction={
    agomelatine:['No início da redução · Introduzir agomelatina 25 mg/dia.','Se necessário, aumentar para 50 mg/dia.'],
    bupropion:['No dia seguinte à suspensão · Introduzir bupropiona 150 mg/dia.'],
    clomipramine:['Após suspender a desvenlafaxina · Introduzir clomipramina em dose baixa no dia seguinte, sob orientação especializada. Evitar sobreposição.'],
    fluoxetine:['No dia seguinte à suspensão · Introduzir fluoxetina na dose-alvo individualizada.','Após 3 semanas · Se necessário, aumentar gradualmente.'],
    mirtazapine:['No início da redução · Introduzir mirtazapina 15 mg/dia.','Após suspender a desvenlafaxina · O roteiro análogo passa a usar mirtazapina 30 mg/dia em monoterapia.'],
    paroxetine:['No dia seguinte à suspensão · Introduzir paroxetina com 50% da dose-alvo.','Após uma semana · Avaliar aumento para 100% da dose-alvo.'],
  };
  return {
    stop:desvenlafaxineTaper,
    start:introduction[to]??[
      'Durante a redução · Introduzir o tricíclico em dose baixa. O roteiro análogo aumenta em cerca de 25% da dose-alvo a cada 3 dias, conforme tolerância.',
    ],
    caution:protocol.caution?.filter(item=>!item.includes('venlafaxina')),
  };
}

function desvenlafaxineSwitchReview(protocol,from,to) {
  const entering=to==='desvenlafaxine';
  const adapted=entering?toDesvenlafaxine(protocol,from):fromDesvenlafaxine(protocol,to);
  const review=buildSwitchReview(adapted,from,to);
  const other=entering?from:to;
  const contextSource=entering?{
    fluoxetine:'spsSSRI', fluvoxamine:'spsSSRI', paroxetine:'spsSSRI',
    citalopram:'spsSSRI', escitalopram:'spsSSRI', sertraline:'spsSSRI',
    vortioxetine:'spsVortioxetine', clomipramine:'spsTCA',
    amitriptyline:'spsTCA', imipramine:'spsTCA', nortriptyline:'spsTCA',
  }[other]:'spsSNRI';
  const maoi=other==='tranylcypromine';
  return {
    ...review,adapted:true,kind:maoi?'warn':'info',
    notice:protocol?'Adaptação para desvenlafaxina. A fonte descreve a troca com venlafaxina. As etapas foram ajustadas à bula e às apresentações brasileiras da desvenlafaxina.':'O Psychiatrienet não tem roteiro para este par. O esquema abaixo usa as bulas brasileiras e a orientação de troca entre IRSNs.',
    cautions:[desvenlafaxineFormulations,...review.cautions],
    refs:['doseDesvenlafaxine',...(other==='venlafaxine'?['doseVenlafaxine','vaSwitch']:contextSource?[contextSource]:[])],
  };
}

function moodCombinationReview(protocol, from, to) {
  const actions=[];
  const cautions=[...(protocol.caution??[])];
  const refs=[];
  const selected=[from,to];
  const notices=[];
  let kind='info';

  if(protocol.discouraged) {
    actions.push(guideAction('alert','Associação desaconselhada',[
      'O Psychiatrienet desaconselha a associação destes dois antipsicóticos.',
      'O NICE orienta reservar a sobreposição para períodos breves, como durante uma troca.',
    ]));
    refs.push('niceBip');
    kind='warn';
  } else {
    if(protocol.adjust) actions.push(guideAction('adjust','Rever '+switchGuideName(from),protocol.adjust));
    if(protocol.add) actions.push(guideAction('start','Adicionar '+switchGuideName(to),protocol.add));
    else notices.push('O Psychiatrienet apresenta os cuidados abaixo sem indicar uma dose inicial para '+switchGuideName(to).toLowerCase()+'.');
    if(protocol.monitor) actions.push(guideAction('monitor','Monitorização',protocol.monitor));
  }

  const otherIndications=selected.filter(id=>id==='gabapentin'||id==='topiramate');
  if(otherIndications.length) {
    const names=otherIndications.map(id=>switchGuideName(id).toLowerCase()).join(' e ');
    notices.unshift('O NICE desaconselha '+names+' como tratamento do transtorno bipolar. Consulte este par quando houver outra indicação clínica.');
    refs.push('niceBip');
  }
  if(selected.includes('valproate') && selected.includes('lamotrigine')) {
    refs.push('doseLamotrigineBrazil');
    kind='warn';
  }
  if(selected.includes('valproate') && selected.includes('topiramate')) {
    notices.push('A bula brasileira do divalproato alerta para hiperamonemia, encefalopatia e hipotermia com topiramato. Se houver letargia, vômitos, alteração do estado mental ou hipotermia, avalie a amônia.');
    refs.push('doseDepakoteBrazil');
    kind='warn';
  }

  return {actions,cautions,notice:notices.join(' '),refs,kind,reviewedOn:'18/11/2026'};
}

function switchGuidePlan(mode, operation, from, to) {
  const catalog=switchGuideCatalog[mode];
  if(!catalog || !Object.hasOwn(switchGuideOperations,operation)) return null;
  if(operation!=='switch' && mode!=='antidepressant') return null;

  const isPair=operation==='switch';
  if(!catalog.includes(from) || (isPair && !catalog.includes(to))) return null;
  if(isPair && from===to) {
    return {title:'Escolha medicamentos diferentes',kind:'warn',message:'Selecione outro medicamento para consultar a orientação.'};
  }

  const title=isPair
    ? switchGuideName(from)+(mode==='mood'?' + ':' → ')+switchGuideName(to)
    : 'Suspender '+switchGuideName(from);
  const eyebrow=isPair?switchGuideModes[mode].eyebrow:'SUSPENSÃO DE ANTIDEPRESSIVO';
  const detail=psychiatrienetDetail(mode,operation,from,to);
  const isSwitchProtocol=isPair && (mode==='antidepressant'||mode==='antipsychotic');
  const usesDesvenlafaxine=isPair && (from==='desvenlafaxine'||to==='desvenlafaxine');
  if(!detail) {
    if(usesDesvenlafaxine) {
      return {title,eyebrow,...desvenlafaxineSwitchReview(null,from,to)};
    }
    return {
      title,eyebrow,kind:'warn',table:switchGuideModes[mode].table,
      message:isPair?'O Psychiatrienet não traz um roteiro para esse par.':'O Psychiatrienet não traz um roteiro de suspensão para este medicamento.',
    };
  }

  let review;
  if(mode==='mood') {
    const protocol=psychiatrienetCombinations[detail];
    if(protocol) review=moodCombinationReview(protocol,from,to);
  } else if(isSwitchProtocol) {
    const protocol=psychiatrienetSwitches[detail];
    if(protocol) review=usesDesvenlafaxine?desvenlafaxineSwitchReview(protocol,from,to):sourceSwitchReview(protocol,from,to,detail);
  } else {
    review=psychiatrienetReviews[detail];
  }
  const groups=mode==='antipsychotic'?[...new Set([from,to].flatMap(id=>{
    const group=psychiatrienetAntipsychoticGroups[id];
    return group?[switchGuideName(id)+' aparece no grupo '+group+' na tabela.']:[];
  }))]:[];
  return {
    title,eyebrow,kind:'info',url:psychiatrienetDetailBase+detail,
    actions:[],cautions:[],...review,
    message:review?null:'A seleção aparece na tabela, mas a orientação ainda não está confirmada.',
    groups,
  };
}
