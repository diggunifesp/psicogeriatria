const DEPRESCRIBING_DISCLAIMER = 'Aviso: ferramenta de apoio à decisão clínica destinada a médicos. O cronograma é ilustrativo; o ajuste de dose, o ritmo e a suspensão são individualizados pelo médico conforme indicação, fragilidade, formulação e tolerância. Não substitui a avaliação presencial nem a bula vigente.';

const DEPRESCRIBING_SOURCES = [
  ['deprescribing.org · algoritmos de benzodiazepínicos/drogas-Z e antipsicóticos','https://deprescribing.org/resources/deprescribing-guidelines-algorithms/'],
  ['AGS · Critérios de Beers 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/'],
  ['Pottie et al. · Desprescrição de agonistas benzodiazepínicos','https://pmc.ncbi.nlm.nih.gov/articles/PMC5951648/'],
  ['Bjerre et al. · Desprescrição de antipsicóticos em BPSD','https://pubmed.ncbi.nlm.nih.gov/29358245/'],
  ['Psychiatrienet · suspensão de antidepressivos','https://www.psychiatrienet.nl/switchtabel/show?id=SwitchAntidepressants'],
];

const DEPRESCRIBING_GUIDES = [
  {
    id:'bzd',
    title:'Benzodiazepínicos e drogas-Z',
    short:'BZD e drogas-Z',
    summary:'Redução lenta, em geral 10–25% a cada 2–4 semanas, com desaceleração no terço final. Em ≥ 65 anos, deprescribing.org recomenda oferecer a retirada independentemente da duração do uso.',
    drugs:[
      {id:'clonazepam',name:'Clonazepam',unit:'mg',typical:2,steps:[2,1.5,1,0.75,0.5,0.25,0]},
      {id:'diazepam',name:'Diazepam',unit:'mg',typical:10,steps:[10,7.5,5,4,2.5,1,0]},
      {id:'lorazepam',name:'Lorazepam',unit:'mg',typical:2,steps:[2,1.5,1,0.75,0.5,0.25,0]},
      {id:'alprazolam',name:'Alprazolam',unit:'mg',typical:1,steps:[1,0.75,0.5,0.375,0.25,0.125,0]},
      {id:'bromazepam',name:'Bromazepam',unit:'mg',typical:3,steps:[3,2.5,1.5,1,0.5,0]},
      {id:'zolpidem',name:'Zolpidem',unit:'mg',typical:10,steps:[10,7.5,5,2.5,0]},
      {id:'zopiclone',name:'Zopiclona',unit:'mg',typical:7.5,steps:[7.5,5,3.75,1.875,0]},
      {id:'eszopiclone',name:'Eszopiclona',unit:'mg',typical:2,steps:[2,1.5,1,0.5,0]},
    ],
    consider:[
      'Pessoa com 65 anos ou mais em uso de benzodiazepínico ou droga-Z, independentemente da duração, sobretudo para insônia ou ansiedade crônica.',
      'Uso contínuo além de 4 semanas, quedas, sonolência diurna, prejuízo cognitivo, delirium ou combinação com opioide/gabapentinoide.',
      'Insônia isolada ou comorbidades já tratadas; ausência de indicação aguda como abstinência alcoólica, catatonia, epilepsia ou TCSREM em investigação.',
      'Preferência da pessoa após conversa sobre riscos (quedas, fraturas, cognição, dependência) e benefícios residuais.',
    ],
    taper:[
      'Combinar o plano com a pessoa e o cuidador. Não interromper de forma abrupta após uso prolongado.',
      'Reduzir cerca de 10–25% da dose vigente a cada 2–4 semanas. Em idosos frágeis, preferir o ritmo mais lento (10–12,5% ou intervalos de 4 semanas).',
      'No terço final, desacelerar: reduções de 10–12,5%, intervalos maiores ou dias sem o fármaco, conforme a formulação permitir.',
      'Se houver mais de um hipnótico, retirar um de cada vez. Evitar substituir por outro sedativo de rotina.',
      'Oferecer higiene do sono e TCC-I quando disponível. Tratar dor, noctúria, apneia, depressão e ansiedade que perpetuam a insônia.',
      'Reavaliar a cada 1–2 semanas durante o desmame.',
    ],
    withdrawalVsRelapse:[
      ['Início','Retirada: horas a poucos dias após a redução.','Rebote/recaída: a insônia ou a ansiedade de base retornam de modo mais persistente.'],
      ['Quadro típico','Insônia rebote, irritabilidade, tremor, sudorese, ansiedade aguda, hipersensibilidade sensorial; raramente convulsão se a retirada for abrupta.','Insônia de manutenção, preocupação excessiva ou o sintoma original, sem o cortejo autonômico agudo da abstinência.'],
      ['Curso','Costuma melhorar em dias a poucas semanas se a dose for estabilizada.','Persiste enquanto o transtorno de base não for tratado.'],
      ['Conduta','Pausar o desmame ou voltar à etapa anterior; depois retomar em ritmo mais lento.','Tratar o quadro de base com medidas não farmacológicas e, se preciso, opção com melhor perfil geriátrico.'],
    ],
    monitor:[
      'Acompanhar sono, ansiedade, marcha, quedas, cognição e uso de álcool a cada 1–2 semanas.',
      'Pausar ou retornar à dose anterior se houver abstinência intensa, convulsão, confusão aguda ou sofrimento que impeça o cotidiano.',
      'Sinais de alerta: agitação grave, alucinações, instabilidade autonômica, ideação suicida ou incapacidade de se hidratar/alimentar.',
      'Não usar flumazenil nem retirada abrupta em uso crônico. Encaminhar se houver dependência grave ou múltiplos sedativos.',
    ],
    intervalWeeks:2,
    percents:[100,75,50,37.5,25,12.5,0],
    slowLastThird:true,
  },
  {
    id:'antipsychotic',
    title:'Antipsicóticos em SCPD / BPSD',
    short:'Antipsicóticos em BPSD',
    summary:'Após pelo menos 3–4 meses de estabilidade, sem psicose primária grave, reduzir 25–50% a cada 1–2 semanas e vigiar recorrência de agitação ou psicose.',
    drugs:[
      {id:'risperidone',name:'Risperidona',unit:'mg',typical:1,steps:[1,0.75,0.5,0.25,0]},
      {id:'quetiapine',name:'Quetiapina',unit:'mg',typical:50,steps:[50,37.5,25,12.5,0]},
      {id:'olanzapine',name:'Olanzapina',unit:'mg',typical:5,steps:[5,3.75,2.5,1.25,0]},
      {id:'haloperidol',name:'Haloperidol',unit:'mg',typical:1,steps:[1,0.75,0.5,0.25,0]},
      {id:'aripiprazole',name:'Aripiprazol',unit:'mg',typical:5,steps:[5,2.5,0]},
    ],
    consider:[
      'BPSD tratado por ≥ 3–4 meses, com sintomas controlados ou sem resposta útil ao antipsicótico.',
      'Ausência de psicose primária grave, esquizofrenia, transtorno bipolar ou delirium agudo — nesses casos a retirada segue outra lógica e outra equipe.',
      'Insônia isolada tratada com antipsicótico, uso além do prazo combinado, ou surgimento de parkinsonismo, sedação, quedas ou efeitos metabólicos.',
      'Pelo menos duas tentativas de retirada devem ser consideradas ao longo do tempo, mesmo se a primeira falhar.',
    ],
    taper:[
      'Confirmar indicação original, alvo observável e medidas não farmacológicas já tentadas (dor, infecção, ambiente, rotina).',
      'Reduzir 25–50% da dose a cada 1–2 semanas. Em BPSD grave no início, preferir 25% e intervalos de 2 semanas.',
      'Um esquema prático é 100% → 75% → 50% → 25% → suspensão, com reavaliação a cada etapa.',
      'Se a dose já for baixa e o uso for só para insônia, a redução pode ser mais curta, ainda com monitorização.',
      'Não suspender clozapina de forma abrupta; a retirada exige plano especializado.',
      'Documentar o sintoma-alvo antes de cada redução.',
    ],
    withdrawalVsRelapse:[
      ['Início','Retirada: pode haver inquietação, insônia ou náusea nos primeiros dias após a redução.','Recaída de BPSD: retorno de agitação, agressividade, delírios ou alucinações, em geral após alguns dias a semanas.'],
      ['Quadro típico','Sintomas inespecíficos e transitórios, sem o padrão prévio de risco.','Reaparece o comportamento que motivou o antipsicótico, com prejuízo ou risco.'],
      ['Curso','Melhora com a estabilização da dose.','Persiste ou piora se o gatilho não for tratado.'],
      ['Conduta','Manter a dose atual por 1–2 semanas e só então seguir.','Voltar à menor dose eficaz, tratar causas reversíveis e considerar nova tentativa em cerca de 3 meses.'],
    ],
    monitor:[
      'Reavaliar a cada 1–2 semanas: frequência e gravidade do BPSD, sono, marcha, sintomas extrapiramidais e cuidador.',
      'Pausar se houver recorrência clinicamente relevante de agitação, psicose ou risco a si/terceiros.',
      'Sinais de alerta: agressividade com risco, recusa alimentar, delirium, discinesia de retirada ou sofrimento intenso do paciente.',
      'Em Lewy ou Parkinson, qualquer ajuste de antipsicótico pede revisão especializada.',
    ],
    intervalWeeks:2,
    percents:[100,75,50,25,0],
    slowLastThird:false,
  },
  {
    id:'antidepressant',
    title:'Antidepressivos (ISRS, IRSN, tricíclicos e outros)',
    short:'Antidepressivos',
    summary:'Redução gradual, com desmame mais lento e hiperbólico nas doses finais. Paroxetina, venlafaxina/desvenlafaxina e duloxetina têm alto risco de retirada; a fluoxetina, pela meia-vida longa, costuma ter risco menor. A agomelatina pode ser interrompida sem desmame obrigatório, com seguimento para recaída.',
    drugs:[
      {id:'paroxetine',name:'Paroxetina',unit:'mg',typical:20,steps:[20,15,10,7.5,5,2.5,0],highRisk:true},
      {id:'venlafaxine',name:'Venlafaxina',unit:'mg',typical:75,steps:[75,37.5,25,12.5,0],highRisk:true},
      {id:'desvenlafaxine',name:'Desvenlafaxina',unit:'mg',typical:50,steps:[50,25,12.5,0],highRisk:true},
      {id:'duloxetine',name:'Duloxetina',unit:'mg',typical:60,steps:[60,30,0],highRisk:true,preferSteps:true,note:'Em idosos, o roteiro prático parte de 60 mg/dia, reduz para 30 mg/dia e só então suspende. A etapa final pede cuidado com tontura, zaps, náusea e outros sintomas de retirada.'},
      {id:'sertraline',name:'Sertralina',unit:'mg',typical:50,steps:[50,37.5,25,12.5,0]},
      {id:'escitalopram',name:'Escitalopram',unit:'mg',typical:10,steps:[10,7.5,5,2.5,0]},
      {id:'citalopram',name:'Citalopram',unit:'mg',typical:20,steps:[20,15,10,5,0],preferSteps:true,note:'Reduzir de forma escalonada a partir de 20 mg/dia. Em idosos, conferir QT, sódio e apresentações disponíveis antes de cada etapa.'},
      {id:'fluoxetine',name:'Fluoxetina',unit:'mg',typical:20,steps:[20,10,0],lowRisk:true},
      {id:'mirtazapine',name:'Mirtazapina',unit:'mg',typical:30,steps:[30,22.5,15,7.5,0],preferSteps:true,note:'As apresentações de 15 mg permitem etapas intermediárias. Vigiar retorno da insônia, alteração do apetite e sedação residual durante o desmame.'},
      {id:'bupropion',name:'Bupropiona',unit:'mg',typical:150,steps:[150,0],preferSteps:true,note:'As apresentações brasileiras de liberação prolongada são 150 e 300 mg e em geral não devem ser partidas. Em 300 mg/dia, reduzir para 150 mg/dia e depois suspender.'},
      {id:'trazodone',name:'Trazodona',unit:'mg',typical:100,steps:[100,75,50,25,0],preferSteps:true,note:'Reduzir de forma gradual, sobretudo quando a trazodona vinha sendo usada para sono. Vigiar rebote de insônia, ortostase e quedas.'},
      {id:'agomelatine',name:'Agomelatina',unit:'mg',typical:25,steps:[25,0],lowRisk:true,preferSteps:true,directDiscontinue:true,note:'O Psychiatrienet permite interromper a agomelatina sem desmame obrigatório. Mantenha seguimento clínico para recaída e continue a monitorização hepática conforme a bula até a suspensão.'},
      {id:'amitriptyline',name:'Amitriptilina',unit:'mg',typical:25,steps:[25,20,15,10,5,0]},
      {id:'nortriptyline',name:'Nortriptilina',unit:'mg',typical:25,steps:[25,20,10,5,0]},
    ],
    consider:[
      'Remissão sustentada, em geral ≥ 6–12 meses no primeiro episódio, após revisar risco de recaída, episódios prévios e preferência da pessoa.',
      'Ausência de indicação atual, efeito adverso relevante (hiponatremia, sangramento, queda, anticolinérgico) ou dose acima do necessário.',
      'Não retirar no meio de crise suicida, depressão grave instável ou logo após alta por episódio recente sem plano de seguimento.',
      'Em idosos, reavaliar periodicamente mesmo quando a manutenção foi adequada no início.',
    ],
    taper:[
      'Reduzir cerca de 25% da dose a cada 1–4 semanas, com intervalos maiores em uso prolongado ou retirada prévia difícil.',
      'Paroxetina, venlafaxina, desvenlafaxina e duloxetina: ritmo mais lento, às vezes 10% ou menos nas etapas finais; evitar saltos grandes.',
      'Duloxetina: em idosos, um esquema prático a partir de 60 mg/dia é reduzir para 30 mg/dia e só então suspender, com cuidado especial na etapa final.',
      'Fluoxetina: a meia-vida longa permite reduções mais espaçadas; ainda assim, não suspender de um dia para o outro após uso crônico.',
      'Agomelatina: o Psychiatrienet permite suspensão direta, sem desmame obrigatório. Mantenha seguimento clínico para recaída.',
      'Bupropiona: usar as apresentações XL/SR de 150 e 300 mg sem partir o comprimido; em 300 mg/dia, passar por 150 mg/dia antes de suspender.',
      'Nas doses finais, preferir redução hiperbólica (decrementos menores) porque a ocupação do transportador cai de forma não linear.',
      'Tricíclicos: reduzir gradualmente para evitar rebote colinérgico, insônia e sintomas gripais.',
      'Reavaliar a cada 1–2 semanas nas primeiras etapas e após cada redução.',
    ],
    withdrawalVsRelapse:[
      ['Início','Síndrome de descontinuação: início rápido, em geral em poucos dias após reduzir ou falhar uma dose.','Recaída: em geral semanas após a redução ou a suspensão.'],
      ['Quadro típico','Tontura, choques elétricos (“zaps”), náusea, sintomas gripais, irritabilidade, insônia com sonhos vívidos, desequilíbrio.','Anedonia, humor deprimido, perda de interesse, culpa e o padrão sindrômico original, mais estável ao longo dos dias.'],
      ['Curso','Padrão em onda; melhora em horas a poucos dias se a dose anterior for reintroduzida.','Não melhora de imediato com a reintrodução; a resposta leva semanas.'],
      ['Conduta','Voltar à etapa anterior, depois reduzir mais devagar.','Reavaliar o diagnóstico, o suporte e a necessidade de retomar o antidepressivo.'],
    ],
    monitor:[
      'Perguntar ativamente por tontura, zaps, náusea, ansiedade e humor a cada consulta do desmame.',
      'Pausar se a síndrome de descontinuação for intensa; retornar à dose prévia e só então tentar decremento menor.',
      'Sinais de alerta: ideação suicida, incapacidade funcional, hiponatremia, virada maníaca ou sintomas que não se distinguem de recaída grave.',
      'Manter seguimento por várias semanas após a última dose, sobretudo em IRSN e paroxetina.',
    ],
    intervalWeeks:2,
    percents:[100,75,50,25,12.5,0],
    slowLastThird:true,
  },
  {
    id:'anticholinergic',
    title:'Anticolinérgicos e fármacos com ACB ≥ 2–3',
    short:'Anticolinérgicos / ACB',
    summary:'Priorizar substituição por alternativas com ACB 0 e desmame lento para evitar rebote colinérgico. Inclui oxibutinina, anti-histamínicos sedativos, tricíclicos e biperideno.',
    drugs:[
      {id:'oxybutynin',name:'Oxibutinina',unit:'mg',typical:10,steps:[10,7.5,5,2.5,0]},
      {id:'amitriptyline',name:'Amitriptilina',unit:'mg',typical:25,steps:[25,20,15,10,5,0]},
      {id:'paroxetine',name:'Paroxetina',unit:'mg',typical:20,steps:[20,15,10,5,0]},
      {id:'biperiden',name:'Biperideno',unit:'mg',typical:4,steps:[4,3,2,1,0]},
      {id:'hydroxyzine',name:'Hidroxizina',unit:'mg',typical:25,steps:[25,12.5,0]},
      {id:'olanzapine',name:'Olanzapina',unit:'mg',typical:5,steps:[5,2.5,0]},
    ],
    consider:[
      'Escore ACB ≥ 3, ou qualquer ACB 2–3 em pessoa com demência, delirium, quedas, glaucoma de ângulo estreito, constipação ou retenção urinária.',
      'Uso de oxibutinina, anti-histamínico sedativo, tricíclico, biperideno ou antipsicótico com alta carga quando existe alternativa com ACB 0.',
      'Associação com anticolinesterásico (donepezila, rivastigmina, galantamina), que é antagonizada pelo anticolinérgico.',
      'Queixa cognitiva nova, boca seca intensa, impacto funcional ou polifarmácia anticolinérgica.',
    ],
    taper:[
      'Primeiro, suspender ou substituir o fármaco de maior ACB quando houver alternativa (por exemplo, mirabegrona no lugar de oxibutinina, quando clinicamente adequado).',
      'Se a retirada direta não for possível, reduzir 25% a cada 1–2 semanas, mais devagar em uso prolongado.',
      'Tricíclicos e biperideno: desmame lento para evitar rebote colinérgico (náusea, sudorese, diarreia, inquietação, urgência urinária).',
      'Não retirar de uma vez vários anticolinérgicos. Um fármaco por vez facilita atribuir sintomas.',
      'Reavaliar cognição, intestino, micção e marcha após cada etapa.',
      'Quando ACB ≥ 3, registrar o escore antes e depois da intervenção.',
    ],
    withdrawalVsRelapse:[
      ['Início','Rebote colinérgico: horas a poucos dias após redução rápida.','Recaída do sintoma tratado: retorno de urgência urinária, tremor medicamentoso, dor ou insônia, conforme a indicação original.'],
      ['Quadro típico','Náusea, vômito, sudorese, diarreia, sialorreia, inquietação, urgência miccional.','O sintoma-alvo original reaparece sem o cortejo autonômico de rebote.'],
      ['Curso','Melhora ao desacelerar o desmame.','Pede revisão da indicação e de alternativas com ACB 0.'],
      ['Conduta','Voltar à etapa anterior e reduzir mais devagar.','Tratar o sintoma de base com opção de menor carga anticolinérgica.'],
    ],
    monitor:[
      'Acompanhar cognição, atenção, delirium, constipação, retenção, visão e quedas.',
      'Pausar se o rebote colinérgico for intenso ou se o sintoma original voltar com prejuízo.',
      'Sinais de alerta: retenção urinária aguda na retirada mal conduzida de uso urológico, íleo, confusão ou queda.',
      'Recalcular o ACB após cada substituição.',
    ],
    intervalWeeks:2,
    percents:[100,75,50,25,0],
    slowLastThird:true,
  },
  {
    id:'mood',
    title:'Estabilizadores do humor e gabapentinoides sem indicação atual',
    short:'Humor / gabapentinoides',
    summary:'Redução lenta para evitar crises convulsivas e rebote de ansiedade, especialmente com gabapentina, pregabalina, valproato e carbamazepina quando não há indicação vigente.',
    drugs:[
      {id:'gabapentin',name:'Gabapentina',unit:'mg',typical:900,steps:[900,600,300,100,0]},
      {id:'pregabalin',name:'Pregabalina',unit:'mg',typical:150,steps:[150,100,75,50,25,0]},
      {id:'valproate',name:'Valproato',unit:'mg',typical:500,steps:[500,375,250,125,0]},
      {id:'carbamazepine',name:'Carbamazepina',unit:'mg',typical:400,steps:[400,300,200,100,0]},
      {id:'lamotrigine',name:'Lamotrigina',unit:'mg',typical:100,steps:[100,75,50,25,0]},
      {id:'lithium',name:'Carbonato de lítio',unit:'mg',typical:600,steps:[600,450,300,150,0]},
    ],
    consider:[
      'Ausência de indicação atual: gabapentinoide mantido após resolução da dor, uso off-label sem benefício, ou estabilizador iniciado para sintoma já resolvido.',
      'Efeito adverso relevante: sedação, edema, ataxia, hiponatremia, tremor, piora cognitiva ou interação grave.',
      'Não retirar estabilizador em transtorno bipolar estável, epilepsia ativa ou dor neuropática ainda dependente do fármaco sem plano especializado.',
      'Revisar função renal antes de desmamar gabapentinoides e lítio.',
    ],
    taper:[
      'Confirmar que não há epilepsia, bipolaridade ou dor ainda ativa. Se houver, a retirada não segue este roteiro simplificado.',
      'Gabapentina/pregabalina: reduzir cerca de 10–25% a cada 1–2 semanas; em uso prolongado ou dose alta, alongar para 2–4 semanas.',
      'Valproato e carbamazepina: redução lenta, em geral 10–25% a cada 2–4 semanas, pelo risco de crise e de rebote de humor.',
      'Lítio: desmame gradual, nunca abrupto, com vigilância de recaída afetiva; a retirada rápida aumenta risco de recorrência.',
      'Lamotrigina: reduzir de forma escalonada; não confundir com a titulação de início, que tem regra própria quando há valproato.',
      'Evitar álcool e outros depressores durante o desmame de gabapentinoides.',
    ],
    withdrawalVsRelapse:[
      ['Início','Retirada: 1–7 dias após a redução, sobretudo em gabapentinoides.','Recaída: retorno da dor, da ansiedade, da crise convulsiva ou do episódio de humor, em geral após um intervalo maior.'],
      ['Quadro típico','Ansiedade, insônia, sudorese, náusea, inquietação, parestesias; raramente confusão ou crise se a queda for abrupta.','O sintoma original reaparece com o mesmo padrão clínico de antes do tratamento.'],
      ['Curso','Melhora ao restaurar parte da dose.','Exige reavaliar a indicação e, se preciso, retomar tratamento específico.'],
      ['Conduta','Pausar o desmame ou voltar à etapa anterior.','Tratar a condição de base; não rotular recaída como “dependência” sem critério.'],
    ],
    monitor:[
      'Acompanhar sono, ansiedade, dor, marcha, crises e humor a cada etapa.',
      'Pausar se houver crise convulsiva, abstinência intensa ou recaída afetiva.',
      'Sinais de alerta: convulsão, confusão, ideação suicida, mania/hipomania ou dor incapacitante.',
      'Após retirar carbamazepina, revisar fármacos cuja dose havia sido ajustada pela indução enzimática.',
    ],
    intervalWeeks:2,
    percents:[100,75,50,25,10,0],
    slowLastThird:true,
  },
];

function findDeprescribingGuide(id) {
  return DEPRESCRIBING_GUIDES.find(guide=>guide.id===id)??null;
}

function findDeprescribingDrug(guideId, drugId) {
  const guide=findDeprescribingGuide(guideId);
  return guide?.drugs.find(drug=>drug.id===drugId)??null;
}

function roundTaperDose(value) {
  if(!Number.isFinite(value) || value<=0) return 0;
  if(value>=100) return Math.round(value);
  if(value>=10) return Math.round(value*10)/10;
  return Math.round(value*100)/100;
}

function formatTaperDose(value, unit='mg') {
  if(!value) return 'suspensão';
  const rounded=roundTaperDose(value);
  return `${String(rounded).replace('.',',')} ${unit}`;
}

function generateTaperSchedule({guideId,drugId,startDose,unit}={}) {
  const guide=findDeprescribingGuide(guideId);
  const drug=findDeprescribingDrug(guideId,drugId)??guide?.drugs[0]??null;
  const dose=Number(startDose);
  if(!guide || !drug || !(dose>0) || !Number.isFinite(dose)) {
    return {ok:false,guide,drug,steps:[],warning:DEPRESCRIBING_DISCLAIMER,error:'Informe a classe, o fármaco e uma dose inicial maior que zero.'};
  }
  const interval=guide.intervalWeeks;
  const planned=plannedTaperDoses(guide,drug,dose);
  const steps=planned.doses.map((current,index)=>{
    const week=index*interval;
    const percent=current===0?0:Math.round((current/dose)*1000)/10;
    const last=index===planned.doses.length-1;
    const lastThird=guide.slowLastThird && percent>0 && percent<=25;
    return {
      index:index+1,
      week,
      weekLabel:index===0?'Semana 0 · dose atual':planned.direct?'Suspensão direta':last?`Semana ${week} · suspensão`:`Semanas ${week}–${week+interval-1}`,
      percent:index===0?100:percent,
      dose:current,
      doseLabel:formatTaperDose(current,unit||drug.unit),
      note:index===0?'Registrar indicação, alvo e sintomas basais.':planned.direct?(drug.note||'Suspender e manter seguimento clínico para recaída.'):last?'Suspender somente se as etapas finais foram bem toleradas.':lastThird?'Terço final: manter o ritmo lento e só avançar se a etapa atual estiver estável.':'Manter a etapa por pelo menos o intervalo previsto antes de nova redução.',
    };
  });
  return {
    ok:true,
    guide,
    drug,
    startDose:dose,
    unit:unit||drug.unit,
    intervalWeeks:interval,
    steps,
    warning:DEPRESCRIBING_DISCLAIMER,
    highRisk:Boolean(drug.highRisk),
    lowRisk:Boolean(drug.lowRisk),
    direct:Boolean(planned.direct),
    note:drug.note||'',
  };
}

function plannedTaperDoses(guide, drug, dose) {
  if(drug.directDiscontinue) return {direct:true,doses:[dose,0]};
  if(drug.preferSteps && Array.isArray(drug.steps) && drug.steps.length>=2) {
    const typical=Number(drug.typical)||drug.steps[0];
    let doses=drug.steps.map(step=>step===0?0:roundTaperDose(step*(dose/typical)));
    if(drug.id==='bupropion' && dose>150 && !doses.includes(150)) doses=[dose,150,0];
    const unique=[];
    for(const item of doses) {
      if(!unique.length || unique[unique.length-1]!==item) unique.push(item);
    }
    if(unique[0]!==dose) unique.unshift(dose);
    if(unique.at(-1)!==0) unique.push(0);
    return {direct:Boolean(drug.directDiscontinue),doses:unique};
  }
  const percents=[...guide.percents];
  if(drug.highRisk && !percents.includes(12.5)) percents.splice(-1,0,12.5);
  if(drug.lowRisk) {
    percents.length=0;
    percents.push(100,50,0);
  }
  return {
    direct:false,
    doses:percents.map(percent=>percent===0?0:roundTaperDose(dose*percent/100)),
  };
}

function deprescribingPlanSummary({guideId,drugId,startDose}={}) {
  const guide=findDeprescribingGuide(guideId);
  const schedule=generateTaperSchedule({guideId,drugId,startDose});
  const lines=['PsicoGeriatria — Plano de desprescrição gradual',''];
  if(!guide) {
    lines.push('Nenhum guia selecionado.', '', DEPRESCRIBING_DISCLAIMER);
    return lines.join('\n').trim()+'\n';
  }
  lines.push(`Guia: ${guide.title}`, guide.summary, '');
  if(schedule.ok) {
    lines.push(`Fármaco: ${schedule.drug.name}`, `Dose inicial informada: ${formatTaperDose(schedule.startDose,schedule.unit)}`, '');
    lines.push('Cronograma ilustrativo:');
    schedule.steps.forEach(step=>lines.push(schedule.direct?`- ${step.weekLabel}: ${step.doseLabel}`:`- ${step.weekLabel}: ${step.doseLabel} (${step.percent}%)`));
    lines.push('');
  }
  lines.push('Quando considerar desprescrição:');
  guide.consider.forEach(item=>lines.push(`- ${item}`));
  lines.push('', 'Esquema prático de redução:');
  guide.taper.forEach(item=>lines.push(`- ${item}`));
  lines.push('', 'Retirada vs recaída:');
  guide.withdrawalVsRelapse.forEach(([topic,withdrawal,relapse])=>{
    lines.push(`- ${topic}: ${withdrawal} | ${relapse}`);
  });
  lines.push('', 'Monitoramento e sinais de alerta:');
  guide.monitor.forEach(item=>lines.push(`- ${item}`));
  lines.push('', 'Fontes: deprescribing.org; Critérios de Beers (AGS); STOPP/START; Maudsley Deprescribing Guidelines; Psychiatrienet.');
  lines.push(DEPRESCRIBING_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}

function deprescribingGuidesComplete() {
  return DEPRESCRIBING_GUIDES.length===5 && DEPRESCRIBING_GUIDES.every(guide=>
    guide.consider.length>=3 &&
    guide.taper.length>=4 &&
    guide.withdrawalVsRelapse.length>=3 &&
    guide.monitor.length>=3 &&
    guide.drugs.length>=3
  );
}
