Object.assign(sources, {
  doseMemantine: ['Apsen · Bula brasileira de memantina', 'https://produtos.apsen.com.br/alois-comprimido'],
  emaMemantine: ['EMA · Ebixa, informações do medicamento', 'https://www.ema.europa.eu/pt/documents/product-information/ebixa-epar-product-information_pt.pdf'],
  deprescribeCognition: ['CCCDTD5 · Retirada de medicamentos cognitivos', 'https://doi.org/10.1002/trc2.12099'],
  antiAmyloidAbn: ['Academia Brasileira de Neurologia · Posicionamento sobre antiamiloides', 'https://www.demneuropsy.com.br/wp-content/uploads/2024/10/DN-2024.C002-PT.pdf'],
  lecanemabAnvisa: ['Anvisa · Registro de Leqembi', 'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/leqembi-lecanemabe-novo-registro'],
  donanemabAnvisa: ['Anvisa · Registro de Kisunla', 'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/kisunla-donanemabe-novo-registro'],
  donanemabBrazil: ['Lilly Brasil · Bula profissional de Kisunla, 01/06/2026', 'https://delivery-p137454-e1438138.adobeaemcloud.com/adobe/assets/urn:aaid:aem:7dab472d-b6e6-4434-9939-8247b4856b47/renditions/original/as/KISUNLA_LIT_HCP_01Jun26_1_.pdf?assetname=KISUNLA_LIT_HCP_01Jun26_1_.pdf_NEW_TAB'],
  lecanemabEma: ['EMA · Leqembi, informações do medicamento', 'https://www.ema.europa.eu/pt/documents/product-information/leqembi-epar-product-information_pt.pdf'],
  donanemabEma: ['EMA · Kisunla', 'https://www.ema.europa.eu/en/medicines/human/EPAR/kisunla'],
  lecanemabFdaMri: ['FDA · Ressonância precoce antes da 3ª infusão de Leqembi', 'https://www.fda.gov/drugs/drug-safety-communications/fda-recommend-additional-earlier-mri-monitoring-patients-alzheimers-disease-taking-leqembi-lecanemab'],
  donanemabFda: ['FDA · Kisunla, bula dos EUA', 'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/761248s004lbl.pdf'],
  lecanemabAur: ['Cummings et al. · Recomendações de uso apropriado do lecanemabe', 'https://doi.org/10.14283/jpad.2023.30'],
  donanemabAur: ['Rabinovici et al. · Recomendações de uso apropriado do donanemabe', 'https://doi.org/10.1016/j.tjpad.2025.100150'],
  clarityAd: ['CLARITY AD · Ensaio de lecanemabe', 'https://pubmed.ncbi.nlm.nih.gov/36449413/'],
  trailblazerAlz2: ['TRAILBLAZER-ALZ 2 · Ensaio de donanemabe', 'https://jamanetwork.com/journals/jama/fullarticle/2807533'],
});

categories.cognitiveNmda = 'Antagonista do receptor NMDA';
categories.antiAmyloid = 'Anticorpo monoclonal antiamiloide';

const antiAmyloidUses = 'Tratamento do Alzheimer sintomático inicial, no estágio de comprometimento cognitivo leve (CCL) ou demência leve, com patologia amiloide confirmada e zero ou uma cópia de APOE ε4, conforme o registro brasileiro.';
const antiAmyloidStart = 'Confirme que o quadro clínico é atribuível ao Alzheimer e documente a patologia amiloide (PET amiloide, líquor ou método equivalente validado). Realize genotipagem de APOE com aconselhamento, RM basal e revisão do risco hemorrágico. Uma cópia de APOE ε4 já eleva o risco de ARIA. Registre cognição e função basais e discuta com paciente e cuidador o benefício esperado, os riscos e a viabilidade do seguimento.';
const antiAmyloidSymptoms = 'Nova cefaleia, confusão, alterações visuais ou de marcha, déficit focal ou convulsão exigem avaliação urgente por possível ARIA. Informe a equipe de emergência sobre o antiamiloide antes de considerar trombólise, pois ARIA pode simular AVC.';
const antiAmyloidAccess = 'Medicamento registrado pela Anvisa para infusão intravenosa. Confirme disponibilidade, custo e condições de atendimento com o serviço de infusão. O PCDT do SUS de 2025 lista os tratamentos sintomáticos.';

Object.assign(drugs, {
  memantine: {
    name: 'Memantina',
    category: 'cognitiveNmda',
    group: categories.cognitiveNmda,
    profile: null,
    uses: 'Tratamento sintomático da doença de Alzheimer moderada a grave, em monoterapia ou com um inibidor da acetilcolinesterase conforme o estágio. O NICE também considera uso off-label em corpos de Lewy ou demência da doença de Parkinson quando os anticolinesterásicos são contraindicados ou mal tolerados.',
    adverse: 'Tontura, cefaleia, constipação, sonolência e hipertensão. Confusão e alteração da marcha também podem ocorrer.',
    monitor: 'Registre cognição e função basais e acompanhe tolerabilidade, PA, marcha, quedas e função renal. Reveja uso de amantadina, cetamina e dextrometorfano pela ação aditiva nos receptores NMDA.',
    restrictions: 'Hipersensibilidade à memantina ou aos excipientes contraindica o uso. Em insuficiência hepática grave, o uso é desaconselhado. Ajuste pela depuração de creatinina e confira a bula da apresentação.',
    sources: ['pcdtAlz','doseMemantine','rename','emaMemantine','nice','pd','deprescribeCognition'],
    sus: ['SUS · CEAF','Comprimido de 10 mg para Alzheimer moderado a grave conforme PCDT e critérios do CEAF. Solução oral e comprimido orodispersível são apresentações fora do PCDT.'],
    restricted: true,
    treatmentGuide: [
      ['Quando iniciar','No Alzheimer moderado, o PCDT prevê monoterapia ou associação a um anticolinesterásico. No grave, prevê memantina isolada ou associada à donepezila. O NICE considera adicionar ao anticolinesterásico já em uso no moderado e recomenda oferecer a associação no grave.'],
      ['Dose inicial e função renal','Referência de 5 mg VO/dia, com aumentos de 5 mg por semana conforme tolerância até 20 mg/dia. Para ClCr de 30–49 mL/min, 10 mg/dia, com possibilidade de titular até 20 mg/dia após pelo menos 7 dias se bem tolerado. Para ClCr de 5–29 mL/min, limite de 10 mg/dia. Diálise ou ClCr abaixo dessa faixa requer avaliação individual.'],
      ['Quando reavaliar','O PCDT orienta reavaliação clínica em 3–4 meses e, depois, a cada 6 meses. Documente a evolução cognitiva e funcional com o paciente e o cuidador.'],
      ['Quando interromper','O PCDT orienta interromper por intolerância ou por ausência de melhora ou estabilização depois de pelo menos seis meses. Também prevê interrupção se o MEEM cair abaixo de 3 (até quatro anos de escolaridade) ou de 5 (mais de quatro anos).'],
      ['Retirada programada','O consenso CCCDTD5 sugere reduzir a dose em 50% a cada quatro semanas até a dose inicial, mantê-la por quatro semanas e suspender. Se houver piora clinicamente relevante atribuível à retirada, reavalie a possibilidade de reintrodução.'],
    ],
  },
  donanemab: {
    name: 'Donanemabe',
    category: 'antiAmyloid',
    group: categories.antiAmyloid,
    profile: null,
    uses: antiAmyloidUses,
    adverse: 'Reações infusionais, cefaleia e ARIA, frequentemente assintomática. ARIA-E é edema vasogênico ou efusão sulcal. ARIA-H inclui micro-hemorragias e siderose superficial. Hemorragia intracerebral, anafilaxia e eventos fatais podem ocorrer.',
    monitor: antiAmyloidSymptoms,
    restrictions: 'Fora da indicação brasileira com duas cópias de APOE ε4. Não iniciar durante anticoagulação contínua. Reveja contraindicações da bula, incluindo hipersensibilidade grave, achados de risco na RM (por exemplo, >4 micro-hemorragias, siderose superficial, edema vasogênico ou doença importante da substância branca) e impossibilidade de monitorar por RM.',
    access: antiAmyloidAccess,
    sources: ['donanemabAnvisa','donanemabBrazil','antiAmyloidAbn','trailblazerAlz2','donanemabEma','donanemabFda','donanemabAur'],
    treatmentGuide: [
      ['Quando iniciar',antiAmyloidStart],
      ['Benefício e risco nos estudos','No TRAILBLAZER-ALZ 2, a diferença média foi de 2,92 pontos no iADRS a favor do donanemabe em 76 semanas, na população combinada. ARIA-E radiológica ocorreu em 24,0% com donanemabe e 2,1% com placebo no esquema original do ensaio. O benefício esperado é desacelerar o declínio cognitivo e funcional.'],
      ['Infusões e ressonância','A bula brasileira consultada prevê infusão IV a cada 4 semanas (700 mg nas três primeiras, depois 1.400 mg). Faça RM basal recente (até um ano), antes da 2ª infusão, antes do aumento de dose (4ª) e antes da 7ª. A bula sugere considerar RM também antes da 3ª na presença de fatores de risco. O esquema e o calendário do FDA têm diferenças.'],
      ['Quando pausar','Adie a infusão diante de suspeita de ARIA e faça avaliação clínica e por RM. A bula orienta pausar com ARIA sintomática ou moderada/grave na imagem. A retomada depende de resolução da ARIA-E ou estabilização da ARIA-H, resolução dos sintomas e revisão do risco. Suspenda o donanemabe se passar a ser necessária anticoagulação.'],
      ['Quando encerrar','Encerre com depuração amiloide demonstrada por método validado, ao atingir 18 meses ou com progressão para Alzheimer moderado. A bula prevê descontinuação permanente se ocorrer hemorragia intracerebral >1 cm. Recomendações internacionais de uso apropriado orientam encerrar em caso de ARIA radiologicamente grave. Interrompa a infusão imediatamente se houver reação grave.'],
    ],
  },
  lecanemab: {
    name: 'Lecanemabe',
    category: 'antiAmyloid',
    group: categories.antiAmyloid,
    profile: null,
    uses: antiAmyloidUses,
    adverse: 'Reações infusionais, cefaleia e ARIA, frequentemente assintomática. Pode ocorrer edema ou efusão (ARIA-E) e micro-hemorragias ou siderose (ARIA-H). Há risco de hemorragia intracerebral, anafilaxia e eventos fatais.',
    monitor: antiAmyloidSymptoms,
    restrictions: 'Fora da indicação brasileira com duas cópias de APOE ε4. Não iniciar durante anticoagulação contínua. Hipersensibilidade e achados de RM como hemorragia intracerebral prévia, >4 micro-hemorragias, siderose superficial ou edema vasogênico exigem exclusão conforme bula. O seguimento requer acesso a RM.',
    access: antiAmyloidAccess,
    sources: ['lecanemabAnvisa','bula','antiAmyloidAbn','clarityAd','lecanemabEma','lecanemabFdaMri','lecanemabAur'],
    treatmentGuide: [
      ['Quando iniciar',antiAmyloidStart],
      ['Benefício e risco nos estudos','No CLARITY AD, em 18 meses o CDR-SB piorou em média 1,21 ponto com lecanemabe e 1,66 com placebo (diferença de 0,45 ponto na população total). ARIA-E ocorreu em 12,6% com lecanemabe e 1,7% com placebo. O benefício esperado é desacelerar o declínio cognitivo e funcional.'],
      ['Infusões e ressonância','O registro brasileiro prevê 10 mg/kg IV a cada 2 semanas. Planeje RM basal e seguimento pela bula brasileira vigente. Como referência internacional, EMA e FDA orientam RM antes da 3ª, 5ª, 7ª e 14ª infusões, com revisão da imagem antes da próxima dose.'],
      ['Quando pausar','Adie a infusão se houver suspeita de ARIA e obtenha avaliação clínica e por RM. A EMA orienta pausar na ARIA-E sintomática ou moderada/grave na imagem e na ARIA-H sintomática leve/moderada ou moderada na imagem. A retomada requer resolução dos sintomas, resolução da ARIA-E ou estabilização da ARIA-H e novo balanço de risco.'],
      ['Quando encerrar','A EMA orienta reavaliar cognição e sintomas a cada seis meses e encerrar com progressão para Alzheimer moderado, hemorragia intracerebral >1 cm, ARIA-H grave ou segunda ARIA-E sintomática ou moderada/grave na imagem. Suspenda e reveja a continuidade se houver necessidade de anticoagulação. Interrompa imediatamente a infusão diante de hipersensibilidade.'],
    ],
  },
});

const antiAmyloidDrugs = ['donanemab','lecanemab'];
const antiAmyloidFields = {
  amyloidDiagnosis: ['Alzheimer como causa do quadro', [
    ['confirmed','Confirmado com biomarcador amiloide'],
    ['pending','Em investigação'],
    ['other','Outra etiologia ou amiloide negativo'],
  ]],
  apoe: ['Genotipagem APOE ε4', [
    ['zero','Zero cópias'],
    ['one','Uma cópia (heterozigoto)'],
    ['two','Duas cópias (homozigoto)'],
  ]],
  amyloidMri: ['RM cerebral e acesso ao seguimento', [
    ['cleared','RM sem exclusão, seguimento viável'],
    ['pending','Avaliação pendente'],
    ['blocked','Achado de exclusão ou RM inviável'],
  ]],
  amyloidBleeding: ['Anticoagulação e risco hemorrágico', [
    ['cleared','Sem anticoagulação, risco revisado'],
    ['anticoagulated','Anticoagulação contínua'],
    ['pending','Risco hemorrágico a esclarecer'],
  ]],
};
const cognitiveReviewChoices = [
  ['tolerated','Em uso e bem tolerado'],
  ['formulation','Dificuldade com um fármaco ou sua formulação'],
  ['classLimited','Classe contraindicada ou mal tolerada'],
];

const cognitiveNeedsStage = (cog) => ['alzheimer','vascular','lewy','parkinson'].includes(cog);
const showCognitiveTreatmentReview = (state) => state.condition==='cognitive' && ['alzheimer','lewy','parkinson'].includes(state.cognition) && Boolean(state.subtype);
const showAntiAmyloidCriteria = (state) => state.condition==='cognitive' && (
  state.cognition==='mci' || (state.cognition==='alzheimer' && state.subtype==='mild')
);

function assessAntiAmyloid(state) {
  const {amyloidDiagnosis,apoe,amyloidMri,amyloidBleeding} = state.antiAmyloid ?? {};
  const pending = [], exclusions = [];

  if (amyloidDiagnosis==='other') exclusions.push('Outra causa identificada ou patologia amiloide não demonstrada.');
  else if (amyloidDiagnosis!=='confirmed') pending.push('Confirmar Alzheimer como causa dos sintomas e documentar amiloide positivo (PET, líquor ou método equivalente validado).');

  if (apoe==='two') exclusions.push('Duas cópias de APOE ε4 ficam fora das indicações brasileiras dos dois medicamentos.');
  else if (!['zero','one'].includes(apoe)) pending.push('Confirmar genótipo APOE ε4 após aconselhamento.');

  if (amyloidMri==='blocked') exclusions.push('RM com achado de exclusão ou impossibilidade de fazer monitorização com RM.');
  else if (amyloidMri!=='cleared') pending.push('Revisar RM basal sem achados de exclusão e garantir acesso ao seguimento.');

  if (amyloidBleeding==='anticoagulated') exclusions.push('Anticoagulação contínua impede o início conforme os registros brasileiros.');
  else if (amyloidBleeding!=='cleared') pending.push('Reconciliar medicamentos e confirmar ausência de anticoagulação contínua e de risco hemorrágico impeditivo.');
  else if (state.risks.has('bleeding')) pending.push('Esclarecer a vulnerabilidade de anticoagulação ou sangramento marcada no cenário.');

  if (state.risks.has('aneurysm')) pending.push('Revisar antecedente de aneurisma, malformação vascular ou hemorragia intracerebral com o centro especializado.');
  if (state.risks.has('pressure')) pending.push('Controlar a pressão arterial antes de considerar início.');

  return {pending,exclusions};
}

function planCognitive(state,{banner,option,note,cite}) {
  const {cognition:cog,subtype,cognitiveReview,risks} = state;
  cite('nice');

  if (cog==='preserved') {
    banner('Cognição preservada','Investigue a queixa cognitiva e os fatores reversíveis. O tratamento farmacológico abordado neste cenário é dirigido a síndromes cognitivas sintomáticas com indicação definida.');
    return;
  }
  if (cog==='mci') {
    cite('mciReview');
    banner('Comprometimento cognitivo leve','Anticolinesterásicos e memantina não são indicados de rotina no CCL. Se a investigação atribuir os sintomas ao Alzheimer com amiloide confirmado, avalie os critérios para antiamiloides.');
    return assessAntiAmyloid(state);
  }
  if (cog==='unknown') {
    banner('Defina a etiologia','Investigue o fenótipo e as causas tratáveis. A etiologia e o estágio orientam a escolha da terapia cognitiva.','warn');
    return;
  }
  if (cog==='ftd') {
    banner('Demência frontotemporal','O NICE desaconselha anticolinesterásicos e memantina para demência frontotemporal. Reveja a etiologia se a apresentação sugerir Alzheimer.','warn');
    return;
  }
  if (cog==='vascular') {
    banner('Demência vascular ou mista','Considere tratamento cognitivo específico se houver Alzheimer, demência com corpos de Lewy ou demência da doença de Parkinson concomitante. Use o perfil correspondente à etiologia associada para revisar o estágio e as indicações, inclusive de memantina.','warn');
    const pending = ['Confirmar o componente neurodegenerativo e o estágio para aplicar a indicação de cada fármaco'];
    option('donepezil','Pode ser discutida se a etiologia concomitante e o estágio forem compatíveis.',0,{target:'Etiologia mista em avaliação',pending});
    option('rivastigmine','Pode ser discutida se a etiologia concomitante e o estágio forem compatíveis.',0,{target:'Etiologia mista em avaliação',pending});
    option('galantamine','Pode ser discutida quando há Alzheimer leve a moderado concomitante e o perfil clínico permite.',0,{target:'Etiologia mista em avaliação',pending});
    return;
  }

  const classLimited = cognitiveReview==='classLimited';
  const cholinergicLimited = classLimited || risks.has('brady');
  const formulationReview = cognitiveReview==='formulation';
  const severe = subtype==='severe';

  if (cog==='alzheimer') {
    cite('pcdtAlz');
    if (subtype==='mild') {
      banner('Alzheimer leve','Compare as opções sintomáticas da classe dos anticolinesterásicos. A avaliação para antiamiloides depende da confirmação amiloide e dos demais critérios de início.');
    } else if (subtype==='moderate') {
      banner('Alzheimer moderado','O PCDT prevê memantina isolada ou associada a um anticolinesterásico. O NICE considera acrescentá-la ao esquema tolerado e reserva a monoterapia nesta fase para intolerância ou contraindicação à classe.');
      const reason = cholinergicLimited
        ? 'Opção em monoterapia quando o anticolinesterásico é contraindicado ou mal tolerado como classe.'
        : cognitiveReview==='tolerated'
          ? 'Considere acrescentar ao anticolinesterásico em uso. Reveja função renal e tolerabilidade.'
          : 'Opção isolada ou combinada conforme o PCDT. Reveja o tratamento atual e a tolerabilidade para decidir se cabe associação.';
      option('memantine',reason);
    } else if (severe) {
      banner('Alzheimer grave','O PCDT prevê memantina, donepezila ou a associação das duas. Reavalie benefício, tolerabilidade e objetivos antes de alterar um tratamento em curso.');
      option('memantine',cholinergicLimited
        ? 'Opção em monoterapia quando houver limitação à classe dos anticolinesterásicos.'
        : 'Opção em monoterapia ou com donepezila. Se um anticolinesterásico é bem tolerado, o NICE orienta oferecer memantina em associação.');
      note('O PCDT inclui donepezila no Alzheimer grave e prevê interrupção de galantamina ou rivastigmina no CDR 3. O NICE orienta a revisar o anticolinesterásico sem usar a gravidade isoladamente como motivo de retirada.');
    }

    if (!classLimited) {
      option('donepezil',severe
        ? 'O PCDT brasileiro inclui donepezila em monoterapia ou associada à memantina no Alzheimer grave.'
        : 'Opção de tomada diária. Reveja tolerância gastrointestinal, sono, pulso, síncope e QT.',formulationReview&&!severe ? 1 : 0);
      if (!severe) {
        option('rivastigmine','Via oral ou por adesivo. A via transdérmica é uma alternativa se tolerabilidade gastrointestinal ou administração oral dificultam o tratamento.');
        option('galantamine','Formulação de liberação prolongada de tomada diária. Reveja função renal e hepática, tolerabilidade gastrointestinal e interações.',formulationReview ? 1 : 0);
      }
    } else if (subtype==='mild') {
      note('Com a classe dos anticolinesterásicos contraindicada ou mal tolerada, reveja o plano sintomático e a etiologia. A indicação habitual da memantina começa no Alzheimer moderado.');
    }
    note('Registre cognição, função e objetivos basais para julgar benefício e tolerabilidade no seguimento.');
    if (subtype==='mild') return assessAntiAmyloid(state);
    if (subtype==='moderate'||severe) {
      note('Se já houver uso de antiamiloide, revise a continuidade com o serviço. A bula brasileira de Kisunla e a orientação da EMA para Leqembi preveem encerrar ao evoluir para Alzheimer moderado.');
      cite('donanemabBrazil','lecanemabEma');
    }
    return;
  }

  if (isLewy(cog)) {
    const lewy = cog==='lewy';
    if (!lewy) cite('pd');
    const title = lewy ? 'Demência com corpos de Lewy' : 'Demência da doença de Parkinson';
    if (cholinergicLimited) {
      banner(title,'Com limitação aos anticolinesterásicos, o NICE permite considerar memantina. O uso nesta etiologia é off-label no Brasil e requer avaliação especializada.','warn');
      option('memantine','Alternativa off-label se a classe dos anticolinesterásicos é contraindicada ou não tolerada.',1);
    } else if (lewy) {
      banner(title,severe
        ? 'Na fase grave, considere donepezila ou rivastigmina e reveja resposta, fragilidade e tolerabilidade.'
        : 'Donepezila ou rivastigmina são as opções preferenciais. Galantamina é alternativa após intolerância a ambas.');
    } else {
      banner(title,severe
        ? 'Na fase grave, o NICE orienta considerar um anticolinesterásico. A rivastigmina é a opção priorizada para avaliação.'
        : 'O NICE recomenda um anticolinesterásico na fase leve a moderada. A rivastigmina é a opção priorizada para avaliação.');
    }

    if (!classLimited) {
      option('rivastigmine',lewy
        ? 'Uma das opções preferenciais. Acompanhe peso, tolerabilidade gastrointestinal, pulso e reações cutâneas se usar adesivo.'
        : 'Opção preferencial, com evidência direta por via oral. Confira a indicação da formulação e vigie tremor, peso e síncope.');
      option('donepezil',lewy
        ? 'Uma das opções preferenciais. Acompanhe cognição, alucinações, pulso, síncope, peso e sono.'
        : 'Alternativa em discussão especializada. Confira a indicação da formulação e o uso off-label.',lewy ? 0 : 1);
      if (lewy&&!severe) option('galantamine','Alternativa após intolerância a donepezila e rivastigmina.',1,{target:'Alternativa por intolerância',pending:['Confirmar intolerância às duas opções preferenciais']});
      if (!lewy) option('galantamine','Alternativa em discussão especializada. Pondere função renal e hepática e uso off-label.',2);
    }
    if (!cholinergicLimited) note('Se a classe dos anticolinesterásicos for contraindicada ou mal tolerada, o NICE considera memantina como alternativa off-label.');
    note('No seguimento, acompanhe cognição, função, sintomas neuropsiquiátricos, marcha e disautonomia.');
  }
}
