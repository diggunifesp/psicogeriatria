// Roteiros por par oral e direção. Cada chave corresponde à página indicada pela célula da tabela.
// Dados clínicos conferidos nas tabelas e páginas do Psychiatrienet em 18/11/2026.
// Dias, doses, frações e intervalos da fonte, com redação em português.
const psychiatrienetSwitches = (() => {
  const reduceQuarterEveryThreeDays = [
    "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
  ];
  const halveThenStop = [
    "Dia 1 · Reduzir para 50% da dose original.",
    "Dia 8 · Suspender.",
  ];
  const reduceOverThirteenDays = [
    "Dias 1 a 4 · Manter cerca de 75% da dose original.",
    "Dias 5 a 8 · Manter cerca de 50% da dose original.",
    "Dias 9 a 12 · Manter cerca de 25% da dose original.",
    "Dia 13 · Suspender.",
  ];
  const stopOnFirstDay = [
    "Dia 1 · Suspender.",
    "A fonte admite suspensão direta em qualquer dose nesta troca.",
  ];
  const stopOnFirstDayOnly = [
    "Dia 1 · Suspender.",
  ];
  const reduceMaoiOverTwoWeeks = [
    "Dias 1 a 14 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
  ];
  const reduceClozapine = [
    "Dia 1 · Começar a reduzir 100 mg a cada 4 a 7 dias, até chegar a 100 mg/dia.",
    "Ao chegar a 100 mg/dia · Reduzir 25 mg a cada 3 a 4 dias.",
  ];
  const reduceOverTwentyDays = [
    "Dias 1 a 7 · Manter 100% da dose original.",
    "Dias 8 a 12 · Manter cerca de 75% da dose original.",
    "Dias 13 a 15 · Manter cerca de 50% da dose original.",
    "Dias 16 a 19 · Manter cerca de 25% da dose original.",
    "Dia 20 · Suspender.",
  ];
  const halfThenFullTarget = [
    "Dia 1 · Iniciar com 50% da dose-alvo.",
    "Dia 8 · Passar para 100% da dose-alvo.",
    "A partir do dia 9 · Se necessário, aumentar a dose gradualmente.",
  ];
  const reachTargetOnThirteen = [
    "Dias 1 a 4 · Usar cerca de 25% da dose-alvo.",
    "Dias 5 a 8 · Usar cerca de 50% da dose-alvo.",
    "Dias 9 a 12 · Usar cerca de 75% da dose-alvo.",
    "Dia 13 · Usar a dose-alvo.",
  ];
  const titrateQuarterEveryThreeDays = [
    "Dia 1 · Iniciar a titulação. Aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
  ];
  const overlapAgomelatine = [
    "Dia 1 · Iniciar com 25 mg/dia durante a redução do medicamento atual.",
    "Se necessário, aumentar para 50 mg/dia.",
  ];
  const halfThenFullInOneWeek = [
    "Dias 1 a 3 · Iniciar com 50% da dose-alvo.",
    "Dias 4 a 7 · Usar a dose-alvo.",
  ];
  const immediateQuarterTitration = [
    "A fonte dispensa intervalo de eliminação nesta troca.",
    "Dia 1 · Iniciar a titulação. Aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
  ];
  const titrateClozapine = [
    "Dia 1 · Iniciar com 12,5 mg à noite.",
    "Dia 2 · Usar 25 mg em doses divididas.",
    "Dias 3 a 15 · Aumentar a dose diária em 25 mg a cada 1 a 2 dias.",
    "Dias 16 a 28 · Se necessário, aumentar 50 a 100 mg por semana.",
    "Dividir em duas tomadas, com a menor pela manhã e a maior à noite.",
    "Ajustar os aumentos ao estado clínico.",
  ];
  const reachTargetInFourWeeks = [
    "Semana 1 · Usar cerca de 25% da dose-alvo.",
    "Semana 2 · Usar cerca de 50% da dose-alvo.",
    "Semana 3 · Usar cerca de 75% da dose-alvo.",
    "Semana 4 · Usar a dose-alvo.",
  ];
  const reviewTargetOnDayTwentyEight = [
    "Dias 1 a 4 · Usar cerca de 25% da dose-alvo.",
    "Dias 5 a 8 · Usar cerca de 50% da dose-alvo.",
    "Dias 9 a 12 · Usar cerca de 75% da dose-alvo.",
    "Dia 13 · Usar a dose-alvo.",
    "Dia 28 · Reavaliar a dose e ajustar se necessário.",
  ];
  const monitorQT = [
    "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
    "Existe possibilidade de prolongamento do QT.",
  ];
  const monitorTricyclicLevel = [
    "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
  ];

  return {
    'agomelatine-amitriptyline': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar na dose habitual e subir cerca de 25% (até 50%) a cada 3 dias até a dose-alvo.",
        "Considerar nível sérico de amitriptilina durante a titulação. A fonte orienta coleta após uma semana com dose estável.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-bupropion': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 150 mg/dia.",
      ],
      caution: [
        "A fonte não relata interações graves para esta troca.",
      ],
    },
    'agomelatine-citalopram': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 10 mg/dia.",
        "Após 3 semanas · Atingir a dose-alvo de 20 a 40 mg/dia.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-clomipramine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 50 a 75 mg/dia.",
        "Aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
        "Considerar nível sérico de clomipramina durante a titulação. A fonte orienta coleta após uma semana com dose estável.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-duloxetine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar na dose habitual e subir cerca de 25% (até 50%) a cada 3 dias até a dose-alvo.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-escitalopram': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 10 mg/dia.",
        "Após 3 semanas · Se necessário, aumentar para 20 mg/dia.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-fluoxetine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 20 mg/dia.",
        "Após 3 semanas · Se necessário, aumentar gradualmente até 60 mg/dia.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-fluvoxamine': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
        "A fluvoxamina inibe a metabolização da agomelatina por CYP1A2 e CYP2C9.",
        "Nas doses baixas do roteiro, a fonte considera a interação farmacocinética pouco relevante.",
      ],
    },
    'agomelatine-imipramine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 25 a 75 mg/dia.",
        "Se necessário, aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
        "Considerar nível sérico de imipramina durante a titulação. A fonte orienta coleta após uma semana com dose estável.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-mirtazapine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 2 · Iniciar com 15 mg/dia.",
        "Se necessário, aumentar para 30 mg/dia.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "A fonte não relata interações graves para esta troca.",
      ],
    },
    'agomelatine-nortriptyline': {stop: stopOnFirstDay, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'agomelatine-paroxetine': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'agomelatine-sertraline': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'agomelatine-tranylcypromine': {
      stop: stopOnFirstDay,
      start: [
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'agomelatine-trazodone': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'agomelatine-venlafaxine': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
      ],
    },
    'agomelatine-vortioxetine': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'amisulpride-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'amisulpride-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'amisulpride-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'amisulpride-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amisulpride-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'amitriptyline-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'amitriptyline-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 100 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 50 mg/dia.",
        "Dia 8 · Reduzir para 25 mg/dia.",
        "Dia 15 · Suspender.",
      ],
      start: [
        "Dia 8 · Iniciar com 150 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à amitriptilina por inibição de CYP2D6.",
        "A fonte considera a interação por CYP2D6 pouco relevante nas doses baixas do roteiro.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
      ],
    },
    'amitriptyline-citalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'amitriptyline-clomipramine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'amitriptyline-duloxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'amitriptyline-escitalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'amitriptyline-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina inibem fortemente CYP2D6, via de metabolização da nortriptilina, metabólito ativo da amitriptilina.",
      ],
    },
    'amitriptyline-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à amitriptilina por inibição de CYP2C19.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'amitriptyline-imipramine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Aumentar em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'amitriptyline-mirtazapine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'amitriptyline-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'amitriptyline-paroxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 7 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 14 · Passar para 100% da dose-alvo.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A paroxetina pode elevar a exposição à amitriptilina por inibição de CYP2D6.",
      ],
    },
    'amitriptyline-sertraline': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'amitriptyline-tranylcypromine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'amitriptyline-trazodone': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'amitriptyline-venlafaxine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
      ],
    },
    'amitriptyline-vortioxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'bupropion-agomelatine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 300 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 150 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar com 25 mg/dia durante a redução do medicamento atual.",
        "Dia 8 · Manter apenas agomelatina. Se necessário, aumentar para 50 mg/dia.",
      ],
      caution: [
        "A fonte não relata interações graves para esta troca.",
      ],
    },
    'bupropion-amitriptyline': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à amitriptilina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'bupropion-citalopram': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 10 mg/dia.",
        "Dia 4 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-clomipramine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 37,5 mg/dia.",
        "Dia 8 · Aumentar para 75 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à clomipramina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'bupropion-duloxetine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 30 mg/dia.",
        "Dia 4 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-escitalopram': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 5 mg/dia.",
        "Dia 4 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-fluoxetine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 10 mg/dia.",
        "Dia 8 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-fluvoxamine': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'bupropion-imipramine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à imipramina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'bupropion-mirtazapine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 7,5 a 15 mg/dia.",
        "Dia 4 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-nortriptyline': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à nortriptilina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'bupropion-paroxetine': {
      stop: stopOnFirstDay,
      start: [
        "No dia seguinte à última dose · Iniciar paroxetina 10 mg/dia.",
        "Dia 8 · Se necessário, aumentar a dose gradualmente.",
      ],
    },
    'bupropion-sertraline': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 150 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Suspender.",
      ],
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'bupropion-tranylcypromine': {
      stop: stopOnFirstDay,
      start: [
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'bupropion-trazodone': {
      stop: stopOnFirstDay,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte chama atenção para a interação entre bupropiona e trazodona pela inibição de CYP2D6.",
      ],
    },
    'bupropion-venlafaxine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 37,5 mg/dia.",
        "Dia 8 · Aumentar para 75 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à venlafaxina por inibição de CYP2D6.",
      ],
    },
    'bupropion-vortioxetine': {
      stop: stopOnFirstDay,
      start: [
        "Dia 1 · Iniciar com 5 mg/dia.",
        "Dia 8 · Aumentar para 10 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à vortioxetina por inibição de CYP2D6.",
      ],
    },
    'citalopram-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'citalopram-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'citalopram-bupropion': {
      stop: [
        "Dia 1 · Reduzir para no máximo 20 mg/dia.",
        "Dia 8 · Reduzir para 10 mg/dia.",
        "Dia 15 · Suspender.",
      ],
      start: [
        "Dia 16 · Iniciar com 150 mg/dia.",
        "Dia 23 · Se necessário, aumentar gradualmente até a dose-alvo.",
      ],
      caution: [
        "Se ocorrerem instabilidade emocional, cefaleia ou sintomas gripais durante a redução em 7 a 14 dias, considerar um desmame mais lento.",
      ],
    },
    'citalopram-clomipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: titrateQuarterEveryThreeDays,
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'citalopram-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'citalopram-escitalopram': {
      stop: stopOnFirstDayOnly,
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Dia 2 · Iniciar escitalopram com metade da dose prévia de citalopram em mg.",
      ],
      caution: [
        "A fonte geralmente desaconselha esta troca pela semelhança farmacológica entre escitalopram e citalopram.",
      ],
    },
    'citalopram-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'citalopram-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição ao citalopram por inibição de CYP2C19.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'citalopram-imipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: titrateQuarterEveryThreeDays,
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'citalopram-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'citalopram-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'citalopram-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'citalopram-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
      ],
    },
    'citalopram-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'citalopram-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'citalopram-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'citalopram-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'clomipramine-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'clomipramine-amitriptyline': {
      stop: reduceQuarterEveryThreeDays,
      start: immediateQuarterTitration,
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'clomipramine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 75 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dias 1 a 3 · Reduzir para 50 mg/dia.",
        "Dias 4 a 7 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar bupropiona 150 mg/dia durante a redução de clomipramina acima.",
        "Dia 8 · Manter bupropiona.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à clomipramina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
      ],
    },
    'clomipramine-citalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'clomipramine-duloxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'clomipramine-escitalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'clomipramine-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina inibem CYP2D6 fortemente e CYP3A4 moderadamente. Essas vias participam do metabolismo da clomipramina e de seu metabólito.",
      ],
    },
    'clomipramine-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à clomipramina por inibição de CYP2C19.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'clomipramine-imipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: immediateQuarterTitration,
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'clomipramine-mirtazapine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'clomipramine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'clomipramine-paroxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 7 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 14 · Passar para 100% da dose-alvo.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A paroxetina inibe fortemente CYP2D6, via de metabolização da clomipramina e de seu metabólito.",
      ],
    },
    'clomipramine-sertraline': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'clomipramine-tranylcypromine': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 10 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 10 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'clomipramine-trazodone': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'clomipramine-venlafaxine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
      ],
    },
    'clomipramine-vortioxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'clozapine-amisulpride': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-haloperidol': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-lurasidone': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'clozapine-olanzapine': {
      stop: [
        "Semana 1 · Manter cerca de 75% da dose original.",
        "Semana 2 · Manter cerca de 50% da dose original.",
        "Semana 3 · Manter cerca de 25% da dose original.",
        "Semana 4 · Manter cerca de 12,5% da dose original.",
        "Dia 28 · Suspender.",
      ],
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-paliperidone': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-partial-agonist': {
      stop: reduceClozapine,
      start: halfThenFullInOneWeek,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-quetiapine': {
      stop: [
        "Semana 1 · Manter cerca de 75% da dose original.",
        "Semana 2 · Manter cerca de 50% da dose original.",
        "Semana 3 · Manter cerca de 25% da dose original.",
        "Semana 4 · Manter cerca de 12,5% da dose original.",
        "Dia 28 · Suspender.",
      ],
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-rest-ap': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-risperidone': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'clozapine-sulpiride': {
      stop: reduceClozapine,
      start: reachTargetInFourWeeks,
      caution: [
        "Ao retirar clozapina, considere a possível perda de eficácia, sobretudo na esquizofrenia resistente ao tratamento.",
        "Considerar ECG durante a troca, especialmente se houver risco de prolongamento do QT.",
        "Existe possibilidade de prolongamento do QT.",
      ],
    },
    'duloxetine-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'duloxetine-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'duloxetine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 60 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para no máximo 30 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar com 150 mg/dia durante a redução do medicamento atual.",
        "Dia 8 · Suspender duloxetina e manter bupropiona.",
      ],
    },
    'duloxetine-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-clomipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: titrateQuarterEveryThreeDays,
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'duloxetine-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à duloxetina por inibição de CYP1A2.",
      ],
    },
    'duloxetine-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'duloxetine-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'duloxetine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'duloxetine-paroxetine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 60 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para no máximo 30 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 20 mg/dia.",
      ],
      caution: [
        "Paroxetina e duloxetina podem interferir no metabolismo uma da outra pela inibição de CYP2D6.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'duloxetine-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 5 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 5 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'duloxetine-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'duloxetine-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'escitalopram-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'escitalopram-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'escitalopram-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 10 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para no máximo 5 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 150 mg/dia.",
        "Dia 16 · Se necessário, aumentar gradualmente até a dose-alvo.",
      ],
      caution: [
        "Se ocorrerem instabilidade emocional, cefaleia ou sintomas gripais durante a redução em 7 a 14 dias, considerar um desmame mais lento.",
      ],
    },
    'escitalopram-citalopram': {
      stop: stopOnFirstDayOnly,
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Dia 2 · Iniciar citalopram com o dobro da dose prévia de escitalopram em mg.",
      ],
      caution: [
        "A fonte geralmente desaconselha esta troca pela semelhança farmacológica entre escitalopram e citalopram.",
      ],
    },
    'escitalopram-clomipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: titrateQuarterEveryThreeDays,
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'escitalopram-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'escitalopram-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'escitalopram-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição ao escitalopram por inibição de CYP2C19.",
      ],
    },
    'escitalopram-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'escitalopram-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'escitalopram-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'escitalopram-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'escitalopram-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
      ],
    },
    'escitalopram-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'escitalopram-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'escitalopram-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'escitalopram-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluoxetine-agomelatine': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: overlapAgomelatine,
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
      ],
    },
    'fluoxetine-amitriptyline': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: [
        "Manter cautela por pelo menos 4 semanas.",
        "Dia 5 · Iniciar com 25 mg/dia.",
        "Dia 15 · Aumentar para 50 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à amitriptilina por inibição de CYP2D6.",
        "Iniciar em dose baixa e titular lentamente.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluoxetine-bupropion': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: [
        "Dia 2 · Iniciar com 150 mg/dia.",
        "Dia 30 · Se necessário, aumentar gradualmente para 300 mg/dia.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à fluoxetina por inibição de CYP2D6.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte orienta manter a dose de bupropiona baixa por 4 semanas devido à persistência da norfluoxetina.",
      ],
    },
    'fluoxetine-citalopram': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 11 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'fluoxetine-clomipramine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Manter cautela por pelo menos 4 semanas.",
        "Dia 5 · Iniciar com 37,5 mg/dia.",
        "Dia 15 · Aumentar para 75 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
        "A fonte dispensa a redução prévia da fluoxetina até 20 mg/dia neste roteiro pela atividade serotoninérgica do medicamento de destino.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à clomipramina por inibição de CYP2D6.",
        "Iniciar em dose baixa e titular lentamente.",
      ],
    },
    'fluoxetine-duloxetine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 15 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'fluoxetine-escitalopram': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 11 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'fluoxetine-fluvoxamine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 11 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'fluoxetine-imipramine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Manter cautela por pelo menos 4 semanas.",
        "Dia 5 · Iniciar com 25 mg/dia.",
        "Dia 15 · Aumentar para 50 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
        "A fonte dispensa a redução prévia da fluoxetina até 20 mg/dia neste roteiro pela atividade serotoninérgica do medicamento de destino.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à imipramina por inibição de CYP2D6.",
        "Iniciar em dose baixa e titular lentamente.",
      ],
    },
    'fluoxetine-mirtazapine': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
      ],
    },
    'fluoxetine-nortriptyline': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: [
        "Manter cautela por pelo menos 4 semanas.",
        "Dia 5 · Iniciar com 25 mg/dia.",
        "Dia 15 · Aumentar para 50 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à nortriptilina por inibição de CYP2D6.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "Iniciar em dose baixa e titular lentamente.",
      ],
    },
    'fluoxetine-paroxetine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 15 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'fluoxetine-sertraline': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 15 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'fluoxetine-tranylcypromine': {
      stop: [
        "Dia 1 · Suspender.",
        "Após suspender, aguardar 5 semanas de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 5 semanas de intervalo de eliminação pela meia-vida prolongada.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A norfluoxetina tem meia-vida de cerca de uma semana. A fonte orienta um intervalo de eliminação prolongado.",
      ],
    },
    'fluoxetine-trazodone': {
      stop: stopOnFirstDayOnly,
      start: [
        "Dia 5 · Iniciar com 50% da dose-alvo.",
        "Dia 10 · Passar para 100% da dose-alvo.",
        "A partir do dia 15 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
        "A fonte recomenda atenção à interação entre fluoxetina e trazodona por pelo menos 4 semanas.",
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'fluoxetine-venlafaxine': {
      stop: stopOnFirstDayOnly,
      start: [
        "Manter cautela por pelo menos 4 semanas.",
        "Dia 5 · Iniciar com 37,5 mg/dia.",
        "Dia 15 · Aumentar para 75 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fluoxetina e a norfluoxetina podem elevar a exposição à venlafaxina por inibição de CYP2D6.",
        "A fonte dispensa a redução prévia da fluoxetina até 20 mg/dia neste roteiro pela atividade serotoninérgica do medicamento de destino.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
      ],
    },
    'fluoxetine-vortioxetine': {
      stop: [
        "Antes do dia 1 · Reduzir aproximadamente 20 mg por semana.",
        "Dia 1 · Suspender quando a dose chegar a 20 mg/dia.",
      ],
      start: [
        "Dia 5 · Iniciar com 5 mg/dia.",
        "Dia 15 · Aumentar para 10 mg/dia.",
        "A partir do dia 20 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A fluoxetina e a norfluoxetina podem elevar a exposição à vortioxetina por inibição de CYP2D6.",
        "A fonte dispensa a redução prévia da fluoxetina por causa da eliminação prolongada da fluoxetina e de seu metabólito ativo.",
      ],
    },
    'fluvoxamine-agomelatine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia durante a redução do medicamento atual.",
        "Dia 11 · Se necessário, aumentar para 50 mg/dia.",
      ],
      caution: [
        "A fluvoxamina inibe a metabolização da agomelatina, principalmente por CYP1A2 e também por CYP2C9 e CYP2C19.",
      ],
    },
    'fluvoxamine-amitriptyline': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à amitriptilina por inibição de CYP2C19.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'fluvoxamine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 150 mg/dia e manter por uma semana.",
        "Dia 16 · Se necessário, aumentar gradualmente até a dose-alvo.",
      ],
      caution: [
        "Se ocorrerem instabilidade emocional, cefaleia ou sintomas gripais durante a redução em 7 a 14 dias, considerar um desmame mais lento.",
      ],
    },
    'fluvoxamine-citalopram': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Dia 9 · Iniciar com 20 mg/dia.",
      ],
    },
    'fluvoxamine-clomipramine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 37,5 mg/dia.",
        "Dia 8 · Aumentar para 75 mg/dia.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à clomipramina por inibição de CYP2C19.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'fluvoxamine-duloxetine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 30 mg/dia.",
        "Dia 18 · Aumentar para 60 mg/dia.",
      ],
      caution: [
        "A fluvoxamina inibe a metabolização da duloxetina por CYP1A2.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluvoxamine-escitalopram': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Dia 9 · Iniciar com 10 mg/dia.",
      ],
    },
    'fluvoxamine-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluvoxamine-imipramine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à imipramina por inibição de CYP2C19.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'fluvoxamine-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'fluvoxamine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'fluvoxamine-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluvoxamine-sertraline': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
        "Dia 9 · Iniciar sertralina 50 mg/dia no dia seguinte à suspensão.",
      ],
    },
    'fluvoxamine-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'fluvoxamine-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluvoxamine-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'fluvoxamine-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'haloperidol-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'haloperidol-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'haloperidol-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'haloperidol-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'haloperidol-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'imipramine-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'imipramine-amitriptyline': {
      stop: reduceQuarterEveryThreeDays,
      start: immediateQuarterTitration,
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'imipramine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 75 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dias 1 a 3 · Reduzir para 50 mg/dia.",
        "Dias 4 a 7 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 4 · Iniciar bupropiona 150 mg/dia durante a redução de imipramina acima.",
        "Dia 8 · Suspender imipramina e manter bupropiona.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à imipramina por inibição de CYP2D6.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
      ],
    },
    'imipramine-citalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'imipramine-clomipramine': {
      stop: reduceQuarterEveryThreeDays,
      start: immediateQuarterTitration,
      caution: [
        "A fonte admite uma dose inicial relativamente alta por se tratar de dois tricíclicos com ação anticolinérgica.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'imipramine-duloxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'imipramine-escitalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'imipramine-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina inibem fortemente CYP2D6, via de metabolização da desipramina, metabólito ativo da imipramina.",
      ],
    },
    'imipramine-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à imipramina por inibição de CYP2C19.",
      ],
    },
    'imipramine-mirtazapine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'imipramine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'imipramine-paroxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 7 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 14 · Passar para 100% da dose-alvo.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A paroxetina pode elevar a exposição à imipramina por inibição de CYP2D6.",
      ],
    },
    'imipramine-sertraline': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'imipramine-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'imipramine-trazodone': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'imipramine-venlafaxine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
      ],
    },
    'imipramine-vortioxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'lurasidone-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'lurasidone-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'lurasidone-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'lurasidone-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'mirtazapine-agomelatine': {
      stop: reduceQuarterEveryThreeDays,
      start: overlapAgomelatine,
      caution: [
        "A fonte não relata interações graves para esta troca.",
      ],
    },
    'mirtazapine-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'mirtazapine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 30 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 15 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar com 150 mg/dia durante a redução do medicamento atual.",
        "Dia 8 · Suspender mirtazapina e manter bupropiona.",
      ],
      caution: [
        "A fonte não relata interações graves para esta troca.",
      ],
    },
    'mirtazapine-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'mirtazapine-clomipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'mirtazapine-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'mirtazapine-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'mirtazapine-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'mirtazapine-fluvoxamine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 30 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 15 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'mirtazapine-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'mirtazapine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'mirtazapine-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'mirtazapine-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'mirtazapine-tranylcypromine': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta em qualquer dose nesta troca.",
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
      start: [
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'mirtazapine-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'mirtazapine-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'mirtazapine-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'nortriptyline-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'nortriptyline-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'nortriptyline-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dias 1 a 3 · Reduzir para 25 mg/dia.",
        "Dias 4 a 7 · Reduzir para 10 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar bupropiona 150 mg/dia durante a redução de nortriptilina acima.",
        "Dia 8 · Suspender nortriptilina e manter bupropiona.",
      ],
      caution: [
        "A bupropiona pode elevar a exposição à nortriptilina por inibição de CYP2D6.",
        "A fonte recomenda cautela nesta troca.",
        "A sobreposição de bupropiona com um tricíclico pode reduzir o limiar convulsivo.",
      ],
    },
    'nortriptyline-citalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'nortriptyline-clomipramine': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'nortriptyline-duloxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
      ],
    },
    'nortriptyline-escitalopram': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'nortriptyline-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à nortriptilina por inibição de CYP2D6.",
      ],
    },
    'nortriptyline-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'nortriptyline-imipramine': {stop: reduceQuarterEveryThreeDays, start: immediateQuarterTitration, caution: monitorTricyclicLevel},
    'nortriptyline-mirtazapine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'nortriptyline-paroxetine': {
      stop: halveThenStop,
      start: [
        "Dia 8 · Iniciar com 50% da dose-alvo.",
        "Dia 15 · Passar para 100% da dose-alvo.",
        "A partir do dia 16 · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à nortriptilina por inibição de CYP2D6.",
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'nortriptyline-sertraline': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'nortriptyline-tranylcypromine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte dispensa intervalo de eliminação nesta troca.",
      ],
    },
    'nortriptyline-trazodone': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
      ],
    },
    'nortriptyline-venlafaxine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
      ],
    },
    'nortriptyline-vortioxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
      ],
    },
    'olanzapine-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'olanzapine-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'olanzapine-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-partial-agonist': {
      stop: [
        "Semana 1 · Manter 100% da dose original.",
        "Semana 2 · Manter cerca de 75% da dose original.",
        "Semana 3 · Manter cerca de 50% da dose original.",
        "Semana 4 · Manter cerca de 25% da dose original.",
        "Semana 5 · Manter cerca de 12,5% da dose original.",
        "Dia 36 · Suspender.",
      ],
      start: halfThenFullInOneWeek,
      caution: monitorQT,
    },
    'olanzapine-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'olanzapine-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'paliperidone-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'paliperidone-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'paliperidone-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paliperidone-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'paroxetine-agomelatine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 a 4 dias.",
      ],
      start: overlapAgomelatine,
      caution: [
        "Se ocorrerem instabilidade emocional, cefaleia ou sintomas gripais durante a redução em 7 a 14 dias, considerar um desmame mais lento.",
      ],
    },
    'paroxetine-amitriptyline': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 a 4 dias.",
      ],
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Ao suspender paroxetina · Aumentar amitriptilina para 50 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à amitriptilina por inibição de CYP2D6.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'paroxetine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 a 4 dias.",
      ],
      start: [
        "Dia 1 · Iniciar com 150 mg/dia.",
        "Dia 8 · Se necessário, aumentar para 300 mg/dia.",
      ],
      caution: [
        "A fonte também admite início da bupropiona durante a redução da paroxetina até 20 mg/dia, antes do dia 1.",
        "A bupropiona é um forte inibidor de CYP2D6.",
      ],
    },
    'paroxetine-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'paroxetine-clomipramine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 37,5 mg/dia.",
        "Dia 8 · Aumentar para 75 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à clomipramina por inibição de CYP2D6.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'paroxetine-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'paroxetine-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'paroxetine-fluoxetine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para no máximo 10 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar com 100% da dose-alvo.",
        "Após 2 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a paroxetina são fortes inibidores de CYP2D6.",
      ],
    },
    'paroxetine-fluvoxamine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'paroxetine-imipramine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Dia 8 · Aumentar para 50 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à imipramina por inibição de CYP2D6.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'paroxetine-mirtazapine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 a 4 dias.",
      ],
      start: [
        "Dia 1 · Iniciar com 15 mg/dia.",
        "Dia 8 · Se necessário, aumentar gradualmente até a dose-alvo.",
      ],
    },
    'paroxetine-nortriptyline': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 20 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 a 4 dias.",
      ],
      start: [
        "A fonte recomenda cautela nesta troca.",
        "Dia 1 · Iniciar com 25 mg/dia.",
        "Ao suspender paroxetina · Aumentar nortriptilina para 50 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à nortriptilina por inibição de CYP2D6.",
        "A inibição enzimática pode retardar o equilíbrio das concentrações. Considere esse efeito ao interpretar níveis séricos.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'paroxetine-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'paroxetine-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'paroxetine-trazodone': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 100 a 150 mg/dia.",
        "Dia 8 · Se necessário, subir 50 mg a cada 3 a 4 dias, até 400 mg/dia.",
      ],
      caution: [
        "O roteiro é para trazodona em dose antidepressiva. Se a dose planejada for inferior a 100 mg/dia, a fonte orienta reduzir gradualmente a paroxetina e usar outro esquema de troca.",
      ],
    },
    'paroxetine-venlafaxine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 37,5 mg/dia.",
        "Dia 8 · Aumentar para 75 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à venlafaxina por inibição de CYP2D6.",
      ],
    },
    'paroxetine-vortioxetine': {
      stop: halveThenStop,
      start: [
        "Dia 1 · Iniciar com 5 mg/dia.",
        "Dia 8 · Aumentar para 10 mg/dia.",
      ],
      caution: [
        "A paroxetina pode elevar a exposição à vortioxetina por inibição de CYP2D6.",
      ],
    },
    'partial-agonist-amisulpride': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight},
    'partial-agonist-clozapine': {
      stop: [
        "Dias 1 a 21 · Manter a dose habitual.",
        "Dia 22 · Suspender.",
      ],
      start: titrateClozapine,
      caution: monitorQT,
    },
    'partial-agonist-haloperidol': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight, caution: monitorQT},
    'partial-agonist-lurasidone': {
      stop: stopOnFirstDayOnly,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'partial-agonist-olanzapine': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight},
    'partial-agonist-paliperidone': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight, caution: monitorQT},
    'partial-agonist-partial-agonist': {stop: reduceOverThirteenDays, start: halfThenFullInOneWeek},
    'partial-agonist-quetiapine': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight, caution: monitorQT},
    'partial-agonist-rest-ap': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight},
    'partial-agonist-risperidone': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight, caution: monitorQT},
    'partial-agonist-sulpiride': {stop: stopOnFirstDayOnly, start: reviewTargetOnDayTwentyEight, caution: monitorQT},
    'quetiapine-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'quetiapine-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'quetiapine-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-partial-agonist': {
      stop: [
        "Semana 1 · Manter cerca de 75% da dose original.",
        "Semana 2 · Manter cerca de 50% da dose original.",
        "Semana 3 · Manter cerca de 25% da dose original.",
        "Semana 4 · Manter cerca de 12,5% da dose original.",
        "Dia 28 · Suspender.",
      ],
      start: halfThenFullInOneWeek,
      caution: monitorQT,
    },
    'quetiapine-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'quetiapine-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen},
    'rest-ap-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'rest-ap-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'rest-ap-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'rest-ap-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'rest-ap-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'risperidone-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'risperidone-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'risperidone-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'risperidone-sulpiride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sertraline-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'sertraline-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'sertraline-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 50 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 25 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 150 mg/dia e manter por uma semana.",
        "Dia 16 · Se necessário, aumentar gradualmente até a dose-alvo.",
      ],
      caution: [
        "Se ocorrerem instabilidade emocional, cefaleia ou sintomas gripais durante a redução em 7 a 14 dias, considerar um desmame mais lento.",
      ],
    },
    'sertraline-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-clomipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'sertraline-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte também admite troca direta, com maior chance de sintomas de retirada ou efeitos adversos.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 12 · Passar para 100% da dose-alvo.",
        "Dia 17 · Aumentar a dose se necessário.",
      ],
      caution: [
        "A fluvoxamina pode elevar a exposição à sertralina por inibição de CYP2C19.",
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'sertraline-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'sertraline-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'sertraline-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'sertraline-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
      ],
    },
    'sertraline-tranylcypromine': {
      stop: [
        "Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Após suspender, aguardar 7 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 7 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'sertraline-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sertraline-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'sulpiride-amisulpride': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-clozapine': {stop: reduceOverThirteenDays, start: titrateClozapine, caution: monitorQT},
    'sulpiride-haloperidol': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-lurasidone': {
      stop: reduceOverThirteenDays,
      start: reachTargetOnThirteen,
      caution: [
        "Há dados adicionais sobre a transição para lurasidona nas referências do protocolo.",
      ],
    },
    'sulpiride-olanzapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-paliperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-partial-agonist': {stop: reduceOverTwentyDays, start: halfThenFullInOneWeek, caution: monitorQT},
    'sulpiride-quetiapine': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-rest-ap': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'sulpiride-risperidone': {stop: reduceOverThirteenDays, start: reachTargetOnThirteen, caution: monitorQT},
    'tranylcypromine-agomelatine': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
      ],
      start: overlapAgomelatine,
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "Reduzir gradualmente a tranilcipromina para limitar sintomas de retirada.",
      ],
    },
    'tranylcypromine-amitriptyline': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
      ],
      start: [
        "Dia 23 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "Reduzir gradualmente a tranilcipromina para limitar sintomas de retirada.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'tranylcypromine-bupropion': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
      ],
      start: [
        "Dia 10 · Iniciar com 150 mg/dia. Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "Reduzir gradualmente a tranilcipromina para limitar sintomas de retirada.",
      ],
    },
    'tranylcypromine-citalopram': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 50% da dose-alvo por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'tranylcypromine-clomipramine': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
      ],
      start: [
        "Dia 23 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "Reduzir gradualmente a tranilcipromina para limitar sintomas de retirada.",
        "Considerar monitorização dos níveis séricos do tricíclico para avaliar exposição e ajustar a dose.",
      ],
    },
    'tranylcypromine-duloxetine': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-escitalopram': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 50% da dose-alvo por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'tranylcypromine-fluoxetine': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
      ],
      start: [
        "A partir do dia 23 · Iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose do IMAO.",
        "Reduzir gradualmente a tranilcipromina para limitar sintomas de retirada.",
      ],
    },
    'tranylcypromine-fluvoxamine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 50% da dose-alvo por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'tranylcypromine-imipramine': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-mirtazapine': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 15 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias ou 50% por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-nortriptyline': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 15 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-paroxetine': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 50% da dose-alvo por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'tranylcypromine-sertraline': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 50% da dose-alvo por semana.",
      ],
      caution: [
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'tranylcypromine-trazodone': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-venlafaxine': {
      stop: reduceMaoiOverTwoWeeks,
      start: [
        "Dia 28 · Iniciar e subir em cerca de 25% da dose-alvo a cada 3 dias.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose de tranilcipromina.",
      ],
    },
    'tranylcypromine-vortioxetine': {
      stop: [
        "Dia 1 · Reduzir em cerca de 25% da dose original a cada 3 dias.",
        "Dia 9 · Suspender.",
        "Após suspender, aguardar 14 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 2 semanas de intervalo de eliminação.",
        "Dia 23 · Iniciar com 10 mg/dia.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
        "A recuperação da atividade da MAO leva cerca de 14 dias após a última dose do IMAO.",
      ],
    },
    'trazodone-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'trazodone-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'trazodone-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 150 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 100 mg/dia.",
        "Dia 3 · Reduzir para 50 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "A fonte dispensa intervalo de eliminação nesta troca e recomenda cautela.",
        "Dia 8 · Iniciar com 150 mg/dia.",
        "Dia 15 · Aumentar para 300 mg/dia.",
      ],
      caution: [
        "A fonte chama atenção para a interação entre bupropiona e trazodona pela inibição de CYP2D6.",
        "Ajustar o escalonamento às apresentações e concentrações de trazodona disponíveis.",
      ],
    },
    'trazodone-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-clomipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'trazodone-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-fluoxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-fluvoxamine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'trazodone-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'trazodone-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'trazodone-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'trazodone-paroxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-tranylcypromine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 150 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Reduzir para 100 mg/dia.",
        "Dia 4 · Suspender.",
      ],
      start: [
        "Se a dose de trazodona for superior a 50 mg, a fonte prevê intervalo de 3 dias e indica começar no dia 4. Em doses de até 50 mg, a fonte menciona início imediato.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'trazodone-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-agomelatine': {stop: reduceQuarterEveryThreeDays, start: overlapAgomelatine},
    'venlafaxine-amitriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'venlafaxine-bupropion': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 75 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Se estiver em 75 mg/dia, reduzir para 37,5 mg/dia ou usar 75 mg de liberação prolongada, conforme a formulação.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 150 mg/dia.",
      ],
    },
    'venlafaxine-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-clomipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'venlafaxine-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina inibem fortemente CYP2D6, podendo prolongar a exposição à venlafaxina e influenciar os sintomas de retirada.",
      ],
    },
    'venlafaxine-fluvoxamine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-imipramine': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'venlafaxine-mirtazapine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 75 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Se estiver em 75 mg/dia, reduzir para 37,5 mg/dia ou usar 75 mg de liberação prolongada, conforme a formulação.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 1 · Iniciar com 15 mg/dia durante a redução do medicamento atual.",
        "Dia 8 · Suspender venlafaxina e manter apenas mirtazapina 30 mg/dia.",
      ],
    },
    'venlafaxine-nortriptyline': {stop: reduceQuarterEveryThreeDays, start: titrateQuarterEveryThreeDays, caution: monitorTricyclicLevel},
    'venlafaxine-paroxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 7 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 14 · Passar para 100% da dose-alvo.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A paroxetina inibe fortemente CYP2D6, podendo prolongar a exposição à venlafaxina e influenciar os sintomas de retirada.",
      ],
    },
    'venlafaxine-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'venlafaxine-tranylcypromine': {
      stop: [
        "Antes do dia 1 · Se a dose for superior a 75 mg/dia, reduzi-la gradualmente até esse limite.",
        "Dia 1 · Se estiver em 75 mg/dia, reduzir para 37,5 mg/dia.",
        "Dia 8 · Suspender.",
        "Após suspender, aguardar 5 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 5 dias de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'venlafaxine-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'venlafaxine-vortioxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'vortioxetine-agomelatine': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta nesta troca.",
      ],
      start: overlapAgomelatine,
    },
    'vortioxetine-amitriptyline': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta nesta troca.",
      ],
      start: titrateQuarterEveryThreeDays,
      caution: monitorTricyclicLevel,
    },
    'vortioxetine-bupropion': {
      stop: [
        "Dia 1 · Reduzir para 5 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 9 · Iniciar com 150 mg/dia.",
      ],
      caution: [
        "A bupropiona inibe fortemente CYP2D6 e pode aumentar a exposição à vortioxetina durante a sobreposição.",
        "A meia-vida da vortioxetina é de cerca de 66 horas. A fonte usa uma semana em 5 mg/dia antes de introduzir a bupropiona para limitar a interação.",
      ],
    },
    'vortioxetine-citalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'vortioxetine-clomipramine': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta nesta troca.",
      ],
      start: titrateQuarterEveryThreeDays,
      caution: monitorTricyclicLevel,
    },
    'vortioxetine-duloxetine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 60 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'vortioxetine-escitalopram': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 10 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'vortioxetine-fluoxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 6 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 100% da dose-alvo.",
        "Após 3 semanas · Se necessário, aumentar a dose gradualmente.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A fluoxetina e a norfluoxetina podem elevar a exposição à vortioxetina por inibição de CYP2D6.",
      ],
    },
    'vortioxetine-fluvoxamine': {
      stop: [
        "Dia 1 · Reduzir para 5 mg/dia.",
        "Dia 8 · Suspender.",
      ],
      start: [
        "Dia 8 · Iniciar com 50 mg/dia.",
        "Dia 22 · A fonte admite acelerar a titulação após a retirada da vortioxetina.",
      ],
      caution: [
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
        "A fonte sinaliza uma possível interação entre fluvoxamina e vortioxetina pela inibição de CYP2C9.",
      ],
    },
    'vortioxetine-imipramine': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta nesta troca.",
      ],
      start: titrateQuarterEveryThreeDays,
      caution: monitorTricyclicLevel,
    },
    'vortioxetine-mirtazapine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 15 mg/dia.",
      ],
    },
    'vortioxetine-nortriptyline': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta nesta troca.",
      ],
      start: titrateQuarterEveryThreeDays,
      caution: monitorTricyclicLevel,
    },
    'vortioxetine-paroxetine': {
      stop: reduceQuarterEveryThreeDays,
      start: [
        "A partir do dia 7 · Quando o medicamento atual estiver em cerca de 25% a 50% de sua dose original, iniciar com 50% da dose-alvo.",
        "Dia 14 · Passar para 100% da dose-alvo.",
      ],
      caution: [
        "A dose-alvo de referência neste roteiro é de 20 mg/dia.",
        "A paroxetina pode elevar a exposição à vortioxetina por inibição de CYP2D6.",
      ],
    },
    'vortioxetine-sertraline': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 100 mg/dia.",
      ],
    },
    'vortioxetine-tranylcypromine': {
      stop: [
        "Dia 1 · Suspender.",
        "A fonte admite suspensão direta em qualquer dose nesta troca.",
        "Após suspender, aguardar 14 dias de intervalo de eliminação.",
      ],
      start: [
        "Aguardar 2 semanas de intervalo de eliminação.",
        "Introduzir tranilcipromina 20 mg/dia e manter por uma semana.",
        "Após a primeira semana · Avaliar aumento da dose.",
      ],
      caution: [
        "O intervalo de eliminação reduz o risco de síndrome serotoninérgica.",
      ],
    },
    'vortioxetine-trazodone': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência no tratamento da depressão é de 150 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
    'vortioxetine-venlafaxine': {
      stop: halveThenStop,
      start: halfThenFullTarget,
      caution: [
        "A dose-alvo de referência neste roteiro é de 75 mg/dia.",
        "A fonte considera a síndrome serotoninérgica improvável, mas recomenda atenção à possibilidade.",
      ],
    },
  };
})();
