// Condutas em situações potencialmente graves no idoso. Apoio à decisão; não substitui protocolo local nem emergência.

const ACUTE_ALERT_DISCLAIMER='Referência de apoio à decisão para médicos. Não substitui avaliação presencial, protocolo institucional, bula vigente nem acionamento da emergência (SAMU 192) quando houver risco imediato.';

const acuteAlertProtocols = [
  {
    id:'agitation-delirium',
    title:'Agitação psicomotora grave / Delirium hiperativo',
    severity:'grave',
    suspect:[
      'Agitação de início agudo, flutuante, com desatenção, alteração do ciclo sono–vigília ou risco de queda, fuga ou heteroagressão.',
      'Antes de qualquer psicotrópico, descartar causas clínicas: infecção, hipóxia, hipoglicemia, dor, retenção urinária, fecaloma, abstinência, distúrbio hidroeletrolítico e fármaco novo.',
    ],
    actions:[
      'Priorizar medidas ambientais: presença de familiar, óculos/aparelho auditivo, iluminação, hidratação, correção de causa reversível e redução de anticolinérgicos.',
      'Se houver risco persistente após essas medidas, usar dose inicial baixa e teto de segurança no idoso; reavaliar em horas, não em dias.',
      'Haloperidol em dose baixa pode ser considerado em delirium hiperativo selecionado, com ECG/QTc se o risco elétrico existir. Evitar benzodiazepínico como primeira linha, salvo abstinência ou crise específica.',
    ],
    avoid:[
      'Não iniciar antipsicótico sem buscar causa clínica aguda.',
      'Alerta crítico: em demência com corpos de Lewy ou doença de Parkinson, antipsicóticos de alta potência (incluindo haloperidol e risperidona) podem causar rigidez grave, rebaixamento e reações potencialmente fatais. Preferir abordagem não farmacológica e discussão especializada; clozapina ou quetiapina só em contexto especializado.',
      'Não associar vários sedativos nem usar contenção como substituto da investigação clínica.',
    ],
  },
  {
    id:'lithium-toxicity',
    title:'Intoxicação por lítio',
    severity:'critico',
    suspect:[
      'Sinais precoces: náusea, vômito, diarreia, tremor fino que se torna grosseiro, poliúria e fraqueza.',
      'Sinais graves: ataxia, disartria, confusão, hiperreflexia, mioclonias, convulsão, arritmia ou rebaixamento.',
      'Gatilhos comuns no idoso: desidratação, febre, AINE, IECA/BRA, tiazídico, dieta hipossódica e piora da TFGe.',
    ],
    actions:[
      'Suspender o lítio imediatamente.',
      'Hidratação e correção de sódio; dosar litemia, creatinina/TFGe e eletrólitos.',
      'Monitorar via aérea, nível de consciência e ECG conforme gravidade.',
      'Avaliar hemodiálise se litemia muito elevada (em geral ≥ 4,0 mEq/L), ou ≥ 2,5 mEq/L com sintomas graves, insuficiência renal importante ou expectativa de queda lenta da litemia; discutir com nefrologia/emergência.',
    ],
    avoid:[
      'Não manter o lítio “só até o resultado” se houver ataxia, disartria ou confusão.',
      'Não restringir sódio nem associar AINE, IECA/BRA ou tiazídico durante a suspeita.',
      'Não interpretar litemia isolada sem o quadro clínico e a função renal.',
    ],
  },
  {
    id:'serotonin-syndrome',
    title:'Síndrome serotoninérgica',
    severity:'critico',
    suspect:[
      'Critérios de Hunter: clônus espontâneo; ou clônus induzível + agitação ou diaforese; ou clônus ocular + agitação ou diaforese; ou tremor + hiperreflexia; ou hipertonia + temperatura > 38 °C + clônus ocular ou induzível.',
      'Contexto típico: ISRS/IRSN/IMAO/tricíclico + outro serotoninérgico (tramadol, linezolida, azul de metileno, triptano, erva-de-são-joão) ou aumento recente de dose.',
    ],
    actions:[
      'Suspender imediatamente todos os agentes serotoninérgicos.',
      'Suporte clínico: via aérea, hidratação, controle da hipertermia e monitorização.',
      'Benzodiazepínico para agitação, rigidez e hipertermia.',
      'Em casos graves, considerar ciproeptadina conforme protocolo local, após suporte e benzodiazepínico.',
    ],
    avoid:[
      'Não tratar como síndrome neuroléptica maligna sem distinguir o quadro: na serotoninérgica predominam clônus e hiperreflexia de instalação rápida.',
      'Não usar antitérmico como medida principal da hipertermia neuromuscular.',
      'Não reintroduzir o serotoninérgico enquanto o quadro não estiver resolvido.',
    ],
  },
  {
    id:'nms',
    title:'Síndrome neuroléptica maligna (SNM)',
    severity:'critico',
    suspect:[
      'Febre, rigidez “em cano de chumbo”, alteração do sensório e disautonomia (PA instável, taquicardia, sudorese) após antipsicótico ou retirada abrupta de dopaminérgico.',
      'CPK muito elevada, leucocitose e risco de rabdomiólise e insuficiência renal.',
      'Instalação em geral mais lenta que a síndrome serotoninérgica; predominam bradicinesia/rigidez, sem clônus típico.',
    ],
    actions:[
      'Suspender o antipsicótico imediatamente; se o quadro começou após retirar levodopa ou agonista, discutir reintrodução com a equipe.',
      'Suporte intensivo: hidratação vigorosa, controle térmico, via aérea e vigilância renal.',
      'Avaliar dantroleno e/ou bromocriptina em casos graves, conforme protocolo e terapia intensiva.',
    ],
    avoid:[
      'Não reintroduzir o mesmo antipsicótico na fase aguda.',
      'Não atribuir a febre apenas a infecção sem examinar rigidez, CPK e fármacos recentes.',
      'Não atrasar suporte enquanto se aguarda exame confirmatório.',
    ],
  },
  {
    id:'hyponatremia',
    title:'Hiponatremia sintomática por psicotrópicos',
    severity:'grave',
    suspect:[
      'Confusão aguda, quedas, náuseas, cefaleia, instabilidade da marcha ou crise convulsiva após ISRS, IRSN, carbamazepina, oxcarbazepina ou outro fármaco associado a SIADH.',
      'Risco maior no idoso frágil, baixo peso, tiazídico e hiponatremia prévia.',
    ],
    actions:[
      'Dosar Na⁺ sérico, glicemia e, conforme o quadro, osmolalidade sérica/urinária.',
      'Suspender o agente causal quando a hiponatremia for sintomática ou clinicamente relevante.',
      'Corrigir com rigor o limite de velocidade: em geral, não ultrapassar 8 mEq/L em 24 h em alto risco de desmielinização osmótica (e não mais que 10–12 mEq/L/24 h nos demais), com reavaliações seriadas.',
      'Crise, rebaixamento ou Na⁺ muito baixo pedem emergência e, se indicado, salina hipertônica em ambiente monitorizado.',
    ],
    avoid:[
      'Não corrigir o sódio com pressa: a síndrome de desmielinização osmótica é o risco da correção rápida demais.',
      'Não manter o psicotrópico causal enquanto o sódio cai ou há sintomas neurológicos.',
      'Não restringir água de forma extrema sem diagnóstico e plano de correção.',
    ],
  },
  {
    id:'qtc-torsades',
    title:'Prolongamento de QTc / risco de Torsades de Pointes',
    severity:'critico',
    suspect:[
      'QTc > 500 ms ou aumento > 60 ms em relação ao basal.',
      'Síncope, palpitação, convulsão ou PCR em uso de citalopram, escitalopram, haloperidol, ziprasidona, tricíclico ou associação de fármacos que prolongam QT.',
      'Hipocalemia, hipomagnesemia, bradicardia, cardiopatia e idade avançada aumentam o risco.',
    ],
    actions:[
      'Suspender fármacos prolongadores de QT e revisar interações.',
      'Corrigir K⁺ para > 4,0 mEq/L e Mg²⁺ para > 2,0 mg/dL.',
      'Monitorização cardíaca se QTc muito prolongado, síncope ou instabilidade.',
      'Se Torsades de Pointes: sulfato de magnésio IV conforme protocolo de emergência, mesmo com Mg²⁺ sérico normal, e suporte avançado de vida.',
    ],
    avoid:[
      'Não manter citalopram/escitalopram acima do teto geriátrico da bula quando o QTc estiver prolongado.',
      'Não repor só potássio e ignorar magnésio.',
      'Não dar alta sem plano de ECG e revisão da lista medicamentosa.',
    ],
  },
];

function acuteAlertById(id) {
  return acuteAlertProtocols.find(item=>item.id===id)??null;
}

function acuteAlertCopy(id) {
  const card=acuteAlertById(id);
  if(!card) return '';
  return [
    `Alerta grave — ${card.title}`,
    `Quando suspeitar: ${card.suspect.join(' ')}`,
    `Conduta imediata: ${card.actions.join(' ')}`,
    `O que evitar: ${card.avoid.join(' ')}`,
    ACUTE_ALERT_DISCLAIMER,
  ].join('\n');
}

function acuteAlertsComplete() {
  return acuteAlertProtocols.length===6 && acuteAlertProtocols.every(card=>
    card.id && card.title && card.suspect.length && card.actions.length && card.avoid.length && acuteAlertCopy(card.id).includes(card.title)
  );
}
