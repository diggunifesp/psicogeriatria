const sodiumChecks = [
  'Dosar sódio basal se houver risco aumentado, como hiponatremia prévia, idade avançada com fragilidade, baixo peso, diuréticos ou outra medicação associada a SIADH.',
  'Em alto risco, o Maudsley propõe reavaliar sódio em 2 e 4 semanas e depois a cada 3 meses conforme o contexto. Após aumento ou troca, reavalie o plano.',
  'Confusão nova, letargia, instabilidade da marcha, náusea ou convulsão pedem avaliação conforme gravidade e investigação de hiponatremia.',
];
const metabolicChecks = [
  'Antes de iniciar, registrar peso/IMC, pressão e pulso, glicemia ou HbA1c, lipídios e sintomas motores. ECG conforme fármaco e risco.',
  'Reavaliar tolerância após início e ajustes. O NICE recomenda peso semanal nas primeiras 6 semanas e, em 12 semanas, peso, PA, pulso, glicemia/HbA1c e lipídios. Individualizar seguimento periódico.',
  'Registrar benefício no sintoma-alvo, sedação, quedas, ortostase, acatisia ou discinesia. Em demência, prever reavaliação até 6 semanas ou antes.',
];
const specificMonitor = {
  clozapine:[
    ['Hemograma e neutrófilos','Hemograma com diferencial e contagem absoluta de neutrófilos antes de iniciar. No fluxo brasileiro consultado, hemograma semanal nas primeiras 18 semanas e após aumentos de dose nesse período, depois mensalmente. Aplicar a bula e o protocolo local, inclusive em interrupções.'],
    ['Sinais de alerta','Febre ou odinofagia pedem contato imediato e hemograma. Monitorar hábito intestinal ativamente. Febre, taquicardia persistente, dispneia ou dor torácica requerem avaliação de miocardite, sobretudo no início. Seguir o protocolo do serviço para PCR/troponina.'],
    ['Dose esquecida ou interrupção','Após interrupção superior a 48 horas, acione a equipe antes de retomar. A dose anterior pode causar hipotensão grave e requer avaliação de retitulação.'],
  ],
  lithium:[
    ['Antes de iniciar','Creatinina/TFGe, ureia e eletrólitos, TSH, cálcio, hemograma e peso. ECG se cardiopatia ou risco cardiovascular.'],
    ['Litemia e seguimento','Colher litemia padronizada, geralmente 12 horas após a dose. O NICE orienta controle uma semana após início ou ajuste, semanal até estabilizar e trimestralmente em idosos. Função renal, cálcio e TSH ao menos semestralmente, com antecipação conforme resultados.'],
    ['Durante intercorrências','Revisar litemia e função renal com desidratação, febre, vômitos, diarreia ou alteração de AINE, IECA/BRA ou diurético. Tremor grosseiro, ataxia ou confusão exigem avaliação de toxicidade.'],
  ],
  valproate:[
    ['Hemograma e fígado','Registrar hemograma com plaquetas, função hepática e peso antes do uso. NICE propõe repetir em 6 meses e anualmente, com controle antecipado conforme o risco.'],
    ['Intercorrências','Considerar nível sérico quando houver dúvida de toxicidade, adesão ou eficácia. Confusão nova requer investigar hiperamonemia, entre outras causas.'],
  ],
  lamotrigine:[
    ['Pele e titulação','Orientar avaliação imediata de rash com febre, mucosite ou sintomas sistêmicos. Valproato aumenta exposição e exige esquema diferente. Após interrupção, confirmar se é necessária nova titulação.'],
  ],
  carbamazepine:[['Laboratório','Hemograma, sódio e função hepática basais e reavaliação conforme risco. Rever ancestralidade e teste HLA quando pertinente, níveis séricos quando indicados e interações por indução enzimática.']],
  oxcarbazepine:[['Sódio','Obter sódio basal e programar controle após início/ajustes e durante uso, especialmente com diurético, baixo sódio prévio ou sintomas.']],
  citalopram:[['Risco elétrico','Revisar ECG, potássio e magnésio quando houver risco cardíaco ou outras medicações que prolongam QT. Verificar limite da bula pela idade e exposição.']],
  escitalopram:[['Risco elétrico','Revisar ECG, potássio e magnésio conforme risco e interações. A exposição aumenta com inibidores de CYP2C19.']],
  risperidone:[['Prolactina e movimento','Investigar sintomas de hiperprolactinemia e medir conforme sintomas ou protocolo. Acompanhar parkinsonismo e função renal.']],
  aripiprazole:[['Acatisia','Perguntar por inquietação interna, insônia e alterações no controle de impulsos. Rever interações CYP2D6/3A4.']],
  brexpiprazole:[['Acatisia e peso','Acompanhar acatisia, mudança de peso, resposta ao alvo e interações CYP2D6/3A4.']],
  zolpidem:[['Comportamentos durante o sono','Perguntar sobre amnésia, quedas e atividades complexas sem plena vigília. Eventos desse tipo requerem revisão imediata.']],
  lemborexant:[['Vigília e interações','Rever sedação residual, queda, paralisia do sono, apneia, função hepática, interações CYP3A e uso de depressores do SNC.']],
};

function monitoringPlan(id) {
  const d=drugs[id];
  if(!d) return [];
  const items=[['O que acompanhar',d.monitor],...(specificMonitor[id]??[])];
  if(isAntidepressant(id) && id!=='tranylcypromine') {
    items.push(['Sódio e SIADH', (['bupropion','mirtazapine'].includes(id) ? 'O risco pode ser menor que com muitos ISRS ou IRSN. ' : '')+sodiumChecks.join(' ')]);
  }
  if(isAntipsychotic(id)) items.push(['Monitorização metabólica e motora',metabolicChecks.join(' ')]);
  if(isHypnotic(id)) items.push(['Sedação, dependência e retirada','Reveja uso real, marcha, cognição, risco respiratório e depressores do SNC. Se uso regular, combine estratégia de redução e seguimento conforme o fármaco e o risco.']);
  return items;
}

function monitoringRefs(id) {
  const refs=['maudsley'];
  if (isAntidepressant(id)) refs.push('siadh');
  if (isAntipsychotic(id) || ['lithium','valproate','lamotrigine'].includes(id)) refs.push('niceBip');
  if (id==='clozapine') refs.push('pcdtCloz','clozSC');
  if (isHypnotic(id)) refs.push(drugs[id].category==='benzo'?'asam':'deprescribeZ');
  return refs;
}
