// Brazilian product labels and adult sleep-medicine evidence have different scopes.
Object.assign(sources,{
  hypersomniaAasm:['AASM · Hipersonias centrais em adultos, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8636351/'],
  modafinilBr:['Libbs · Bula profissional Stavigile, versão 2026','https://www.libbs.com.br/wp-content/uploads/2015/12/Bula-Profissional_Stavigile.pdf'],
  modafinilEma:['EMA · Modafinila: início em idosos e segurança','https://www.ema.europa.eu/en/documents/referral/modafinil-annex-iii-summary-product-characteristics-labeling-or-package-leaflet_en.pdf'],
  lisdexamfetamineBr:['Takeda · Bula profissional Venvanse, março de 2026','https://assets-dam.takeda.com/image/upload/v1772715934/LOC/pt-br/Products/Venvanse/VEN_0226_0326_VPS.pdf'],
  lisdexamfetamineNarcolepsy:['UNIFESP · Lisdexanfetamina na narcolepsia: série de cinco casos','https://www.scielo.br/j/rbp/a/XpYqZZTnXVTZh6FVxzYqjhH/?lang=en'],
});

Object.assign(sleepPatterns,{
  hypersomnia:'Hipersonia / sonolência excessiva · em investigação',
  hypersomniaIdiopathic:'Hipersonia idiopática confirmada',
  hypersomniaNarcolepsy:'Hipersonia · narcolepsia confirmada',
  hypersomniaApnea:'Hipersonia · sonolência residual na apneia tratada',
});
conditions.sleep[2]=Object.entries(sleepPatterns);
Object.assign(safety,{
  hypersomniaReviewed:'Sono suficiente, medicamentos e causas da sonolência revisados',
  papOptimized:'PAP otimizado, adesão e controle da apneia confirmados',
});
Object.assign(risks,{
  arrhythmia:'Arritmia cardíaca conhecida',
  activePsychosis:'Psicose ou agitação importante atual',
  hyperthyroidism:'Hipertireoidismo',
  pheochromocytoma:'Feocromocitoma',
  stimulantAbuse:'História de abuso de drogas',
  glaucoma:'Glaucoma de qualquer tipo',
});

Object.assign(drugs,{
  modafinil:{
    name:'Modafinila',category:'stimulant',group:'Promotor de vigília não anfetamínico',profile:[3,0,0,0,0,0,0,0],
    uses:'Na bula brasileira: sonolência excessiva da narcolepsia, da apneia obstrutiva e do trabalho em turnos. Na hipersonia idiopática, há recomendação forte da AASM para adultos, em uso off-label no Brasil. Na apneia, não substitui o tratamento da obstrução.',
    extra:'Promove vigília; não é tratamento inespecífico de fadiga nem substitui sono suficiente. Dados em maiores de 65 anos são limitados.',
    adverse:'Cefaleia, náusea, insônia, ansiedade, perda de apetite e palpitações. Pode elevar PA/pulso e agravar mania ou psicose; raramente causa reações cutâneas graves.',
    restrictions:'Evitar em arritmias ou hipertensão moderada a grave não controlada; conferir alergias. Em doença renal ou hepática importante, rever indicação, exposição e dose. Avaliar antecedentes psiquiátricos e interações.',
    monitor:'Registrar sonolência e uma meta funcional; acompanhar PA, pulso, peso, sono e sintomas psiquiátricos. Rever função hepática durante o uso e ECG antes de iniciar conforme a referência de segurança.',
    sources:['hypersomniaAasm','modafinilBr','modafinilEma','rename','remume'],
    access:'Sem acesso identificado nas listas RENAME/REMUME SP usadas pela ferramenta. Consulte protocolos locais; disponibilidade privada não significa oferta regular no SUS.',
    treatmentGuide:[
      ['Antes de considerar','Caracterizar a causa da sonolência, sono habitual, sedativos e comorbidades. Na apneia, confirmar tratamento efetivo e adesão ao PAP.'],
      ['Início e seguimento','A EMA descreve 100 mg/dia como início em maiores de 65 anos. A bula brasileira orienta doses menores em idosos e redução pela metade na insuficiência hepática grave. Reavaliar benefício funcional e tolerabilidade; não partir Stavigile.'],
      ['Rever ou suspender','Interromper e avaliar prontamente se houver rash suspeito, mucosite ou reação sistêmica, arritmia ou sintomas psicóticos/maníacos. Sem benefício mensurável, reavaliar indicação e continuidade.'],
    ],
  },
  lisdexamfetamine:{
    name:'Lisdexanfetamina',category:'stimulant',group:'Psicoestimulante anfetamínico',profile:[3,0,0,0,0,1,0,0],
    uses:'Venvanse tem indicação brasileira para TDAH e transtorno de compulsão alimentar em adultos. Para narcolepsia refratária, o uso é off-label, apoiado por uma série de cinco adultos de 22–51 anos; não há recomendação específica da AASM para esta substância.',
    extra:'A bula informa ausência de estudos acima de 55 anos. A ferramenta não o apresenta como tratamento rotineiro da hipersonia idiopática, da sonolência sem diagnóstico ou da apneia.',
    adverse:'Insônia, ansiedade, redução de apetite/peso, aumento de PA/pulso e palpitações; pode agravar agitação ou psicose. Há risco de abuso/dependência, prolongamento de QT e síndrome serotoninérgica em combinações.',
    restrictions:'Conferir cardiopatia sintomática, arteriosclerose avançada, hipertensão moderada/grave, glaucoma, hipertireoidismo, feocromocitoma, agitação e história de abuso de drogas. IMAO concomitante ou nos 14 dias anteriores é contraindicado.',
    monitor:'Rever risco cardiovascular e ECG conforme achados; acompanhar PA/pulso, peso, sono e comportamento. Ajustar limites pela função renal e conferir serotoninérgicos e outros estimulantes.',
    sources:['lisdexamfetamineBr','lisdexamfetamineNarcolepsy','hypersomniaAasm','rename','remume'],
    access:'Sem acesso identificado nas listas RENAME/REMUME SP usadas pela ferramenta. Consulte protocolos locais e indicação; não há oferta regular modelada para hipersonia.',
    treatmentGuide:[
      ['Papel na sonolência','Somente discussão especializada em narcolepsia confirmada e refratária. A série brasileira é pequena e não incluiu idosos. Não extrapolar a dose adulta para um início geriátrico validado.'],
      ['Dose e formulação','Não há esquema geriátrico validado para hipersonia. A cápsula pode ser aberta conforme bula, mas o conteúdo não pode ser fracionado para obter dose menor.'],
      ['Continuidade','Reavaliar alvo e tolerância. Dor torácica, síncope, hipertensão importante ou sintomas psicóticos/maníacos exigem avaliação imediata. Planejar eventual retirada com acompanhamento de humor e sonolência.'],
    ],
  },
});

function planHypersomnolence(state,{banner,option,note,cite}) {
  const {subtype,cognition:cog,safety:s,risks:r}=state;
  cite('hypersomniaAasm','modafinilBr');
  if(subtype==='hypersomnia') {
    banner('Caracterize a hipersonia antes de escolher o fármaco','Diferencie propensão a adormecer de fadiga e apatia. Investigue sono insuficiente, horários, medicamentos, apneia e causas clínicas; use diário de sono e escala de sonolência conforme o contexto.');
    note('Suspeita de hipersonia central pede avaliação em medicina do sono, com polissonografia e teste de latências múltiplas quando indicados. Se o diagnóstico já estiver confirmado, selecione a apresentação correspondente para ver as opções.');
    note('Reveja risco ao dirigir e ao operar máquinas. Um promotor de vigília não substitui sono suficiente ou tratamento da causa.');
    return;
  }
  const labels={hypersomniaIdiopathic:'Hipersonia idiopática confirmada',hypersomniaNarcolepsy:'Sonolência na narcolepsia confirmada',hypersomniaApnea:'Sonolência residual na apneia tratada'};
  if(!labels[subtype]) {
    banner('Confirme a causa da hipersonia','Selecione a apresentação que corresponde ao diagnóstico estabelecido.');
    return;
  }
  if(subtype==='hypersomniaApnea'&&r.has('respiratory')) {
    banner('Reveja o controle da apneia antes do promotor de vigília','A vulnerabilidade marcada informa apneia importante não tratada ou insuficiência respiratória. Confirme e trate esse problema antes de classificar a sonolência como residual de uma apneia adequadamente tratada.','warn');
    return;
  }
  const pending=s.has('hypersomniaReviewed')?[]:['Confirmar sono suficiente e revisão de medicamentos e outras causas'];
  if(subtype==='hypersomniaApnea'&&!s.has('papOptimized')) pending.push('Confirmar PAP otimizado, adesão e controle da apneia antes de tratar a sonolência residual');
  banner(labels[subtype],'Compare o papel na vigília e os riscos individuais. Em idosos, a evidência e a tolerabilidade exigem individualização e seguimento.',isDementia(cog)?'warn':'info');
  const reason=subtype==='hypersomniaIdiopathic'
    ? 'Recomendação forte da AASM em adultos. Uso off-label para hipersonia idiopática no Brasil; dados geriátricos limitados.'
    : subtype==='hypersomniaNarcolepsy'
      ? 'Opção com indicação brasileira e recomendação forte da AASM para a sonolência da narcolepsia. Não trata diretamente a cataplexia.'
      : 'Indicação na bula brasileira para sonolência residual após tratamento adequado da apneia. Manter PAP e seguimento da obstrução.';
  option('modafinil',reason,0,{target:'Vigília diurna',pending});
  if(subtype==='hypersomniaNarcolepsy') {
    cite('lisdexamfetamineNarcolepsy','lisdexamfetamineBr');
    if(s.has('refractory')&&!isDementia(cog)) {
      option('lisdexamfetamine','Alternativa excepcional off-label após resposta insuficiente/intolerância às opções anteriores. Evidência de série de cinco casos, sem idosos; discutir com especialista em sono.',3,{target:'Narcolepsia refratária',pending:[...pending,'Confirmar avaliação especializada e justificar extrapolação para a pessoa idosa']});
    } else {
      note(isDementia(cog)
        ? 'A evidência de lisdexanfetamina na narcolepsia não incluiu idosos ou pessoas com demência; a ferramenta não a extrapola automaticamente para este perfil.'
        : 'Se houver falha ou intolerância ao tratamento específico, marque esse contexto para ver a discussão excepcional de lisdexanfetamina. Ela não é uma opção de primeira linha para narcolepsia.');
    }
  }
  if(subtype==='hypersomniaApnea') note('Sonolência persistente pede revisão de adesão e eficácia do PAP, sono insuficiente, sedativos e outros transtornos. O promotor de vigília não corrige a obstrução.');
  note('Defina uma meta de vigília e função. Acompanhe PA, pulso, peso, sono noturno e sintomas psiquiátricos; reavalie a necessidade de manter o tratamento.');
}

// New restrictions remain distinct from precautions or an unstudied population.
const hypersomniaRiskRules={
  pressure:[['contra','modafinil lisdexamfetamine','Pressão não controlada afasta estes agentes; conferir os limites e as contraindicações da bula.']],
  cardiac:[['avoid','modafinil lisdexamfetamine','Cardiopatia instável, IAM recente ou arritmia grave requer avaliação cardiovascular antes desta opção.']],
  arrhythmia:[['contra','modafinil','A bula brasileira contraindica modafinila em arritmias cardíacas.'],['avoid','lisdexamfetamine','Arritmia conhecida exige revisão especializada do risco cardiovascular.']],
  activePsychosis:[['avoid','modafinil lisdexamfetamine','Psicose ou agitação importante pode piorar com promotores de vigília.']],
  mania:[['avoid','modafinil lisdexamfetamine','Trate a fase maníaca ou mista antes de discutir um agente ativador.']],
  maoi:[['contra','lisdexamfetamine','IMAO concomitante ou nos 14 dias anteriores contraindica lisdexanfetamina.'],['avoid','modafinil','A associação com IMAO tem dados insuficientes e requer revisão especializada.']],
  qt:[['avoid','lisdexamfetamine','QT prolongado conhecido requer alternativa ou avaliação especializada; a bula registra prolongamento de QT.']],
  seizure:[['avoid','lisdexamfetamine','Risco convulsivo relevante exige revisão especializada antes desta opção.']],
  angle:[['contra','lisdexamfetamine','Glaucoma é contraindicação na bula da lisdexanfetamina.']],
  glaucoma:[['contra','lisdexamfetamine','Glaucoma é contraindicação na bula da lisdexanfetamina.']],
  hyperthyroidism:[['contra','lisdexamfetamine','Hipertireoidismo contraindica lisdexanfetamina conforme bula.']],
  pheochromocytoma:[['contra','lisdexamfetamine','Feocromocitoma contraindica lisdexanfetamina conforme bula.']],
  stimulantAbuse:[['contra','lisdexamfetamine','História de abuso de drogas é contraindicação na bula brasileira.'],['avoid','modafinil','Rever risco de abuso e dependência antes de considerar modafinila.']],
};
for(const [risk,rules] of Object.entries(hypersomniaRiskRules)) {
  const refs=['modafinilBr','lisdexamfetamineBr'];
  (riskRules[risk]??=[]).push(...rules.map(rule=>[...rule,refs]));
  specialRisks[risk]??=refs;
}

Object.assign(commercialProducts,{
  modafinil:{reference:'Stavigile',label:'Marca brasileira'},
  lisdexamfetamine:{reference:'Venvanse',label:'Original / referência'},
});
verifiedProducts.modafinil=[100,200].map(amount=>({group:'Stavigile · comprimido oral',strength:amount+' mg',amount,unit:'comprimido',route:'oral',step:1,ref:'modafinilBr'}));
verifiedProducts.lisdexamfetamine=[30,50,70].map(amount=>({group:'Venvanse · cápsula dura',strength:amount+' mg',amount,unit:'cápsula',route:'oral',step:1,ref:'lisdexamfetamineBr'}));
presentationNotes.modafinil='Caixas com 30 comprimidos. Engolir inteiro: não partir, abrir ou mastigar.';
presentationNotes.lisdexamfetamine='Caixas com 28 cápsulas. A bula permite abrir e ingerir todo o conteúdo imediatamente, mas não fracioná-lo para obter dose menor.';
ordinaryStarts.modafinil=['100 mg VO pela manhã · referência internacional para maiores de 65 anos','Individualizar; dados geriátricos limitados. A bula brasileira recomenda doses menores em idosos. Stavigile deve ser ingerido inteiro.','modafinilEma','modafinilBr'];
ordinaryStarts.lisdexamfetamine=['Sem esquema geriátrico validado para hipersonia','O uso na narcolepsia é off-label e especializado; a bula não dispõe de estudos acima de 55 anos.','lisdexamfetamineBr','lisdexamfetamineNarcolepsy'];

specificMonitor.modafinil=[
  ['Segurança','Rever pele e sintomas sistêmicos, PA/pulso, ECG e função hepática. Rash suspeito ou alteração psiquiátrica nova exige avaliação e revisão imediata do tratamento.'],
  ['Interações','Revisar IMAO, indução de CYP3A4 e inibição de CYP2C19, além de anticonvulsivantes e varfarina.'],
];
specificMonitor.lisdexamfetamine=[
  ['Vigilância','Reavaliar peso/ingestão, PA/pulso, sono, humor e benefício funcional após início e ajustes. Rever função renal, uso inadequado e demais estimulantes.'],
  ['Interações','Conferir IMAO e intervalo de 14 dias, serotoninérgicos e outros simpatomiméticos.'],
];

pricing.modafinil={strength:'Stavigile 100 mg · comprimido',qty:30,observedAt:'27/11/2026',offers:[
  ['Drogaria São Paulo',146.03,'https://www.drogariasaopaulo.com.br/stavigile'],
]};
pricing.lisdexamfetamine={strength:'Venvanse 30 mg · cápsula',qty:28,observedAt:'27/11/2026',offers:[
  ['Pague Menos',389.99,'https://www.paguemenos.com.br/venvanse-30mg-com-28-comprimidos-psicotropicos-p-a3/p'],
]};
