// Monitoramento prático (exames e ECG) por fármaco e classe, com tempos basal vs seguimento.

function practicalEscape(value) {
  return String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

const practicalClassPlans = {
  ssri:{
    title:'ISRS',
    basal:['Na⁺ sérico basal, sobretudo em idosos frágeis, baixo peso, hiponatremia prévia ou uso de tiazídico.','Revisar sangramento, outros serotoninérgicos e risco de queda.'],
    followup:['Repetir Na⁺ em 1–2 semanas após início ou aumento, e antes se houver confusão, queda, náusea ou instabilidade da marcha.','Reavaliar tolerância gastrointestinal, sono e interações.'],
    copy:'ISRS: Na⁺ basal e em 1–2 semanas (idoso frágil/tiazídico); repetir se confusão, queda ou náusea.',
  },
  snri:{
    title:'IRSN',
    basal:['Na⁺ sérico basal.','PA e pulso basais, especialmente com venlafaxina, desvenlafaxina ou duloxetina.','Função renal; duloxetina: evitar se TFGe < 30 ou hepatopatia importante.'],
    followup:['Na⁺ em 1–2 semanas.','PA em 1–2 semanas e após aumentos de dose.','Vigiar retirada se houver doses omitidas.'],
    copy:'IRSN: Na⁺ basal e em 1–2 semanas; PA basal, em 1–2 semanas e após aumentos; função renal.',
  },
  tca:{
    title:'Tricíclico',
    basal:['ECG basal obrigatório em idosos: PR, QRS e QTc.','PA em ortostase.','Carga anticolinérgica, glaucoma, retenção urinária e constipação.'],
    followup:['Repetir ECG se houver aumento de dose, síncope, palpitação ou novo fármaco que alargue QRS/QTc.','Reavaliar ortostase, cognição, intestino e micção nas primeiras semanas.'],
    copy:'Tricíclico no idoso: ECG basal (PR, QRS, QTc), PA ortostática e carga anticolinérgica; repetir ECG se dose, síncope ou novo fármaco de risco.',
  },
  ap2:{
    title:'Antipsicótico atípico',
    basal:['Peso, IMC e circunferência abdominal.','PA.','Glicemia de jejum ou HbA1c.','Perfil lipídico.','ECG/QTc se cardiopatia, síncope, eletrólitos alterados ou associação que prolongue QT.','Sintomas motores basais.'],
    followup:['Peso nas primeiras semanas.','Em 3 meses: peso/IMC/circunferência, PA, glicemia/HbA1c e lipídios.','Depois, anualmente ou antes se houver ganho de peso ou alteração metabólica.','ECG/QTc no seguimento se o risco persistir.','Reavaliar necessidade em demência em até 6 semanas.'],
    copy:'Antipsicótico atípico: peso/IMC/circunferência, PA, glicemia/HbA1c e lipídios basais, em 3 meses e anual; ECG/QTc se risco.',
  },
  ap1:{
    title:'Antipsicótico típico',
    basal:['ECG/QTc basal, sobretudo com dose mais alta, cardiopatia ou associação que prolongue QT.','K⁺ e Mg²⁺ se houver risco elétrico.','Sintomas extrapiramidais basais.'],
    followup:['ECG/QTc no seguimento, especialmente após aumento de dose ou nova associação.','Vigiar parkinsonismo, acatisia, distonia e discinesia tardia em cada retorno.'],
    copy:'Haloperidol/típico: ECG/QTc basal e no seguimento (dose alta ou associação); vigiar sintomas extrapiramidais e discinesia tardia.',
  },
  cholinergic:{
    title:'Inibidor da colinesterase',
    basal:['Frequência cardíaca basal.','ECG se bradicardia, bloqueio de condução, síncope ou cardiopatia.','Peso, apetite e sintomas gastrointestinais basais.'],
    followup:['FC e sintomas de bradicardia/síncope após início e titulação.','Peso e apetite a cada retorno.','ECG de seguimento se a FC cair ou surgirem pré-síncope/síncope.'],
    copy:'Anticolinesterásico: FC e ECG basal se bradicardia/bloqueio; peso, apetite e sintomas GI no seguimento.',
  },
};

const practicalDrugPlans = {
  lithium:{
    title:'Lítio',
    basal:['Creatinina / TFGe.','Na⁺, K⁺ e Ca²⁺.','TSH.','ECG se idade > 40–50 anos ou cardiopatia.','Revisar AINE, IECA/BRA, tiazídico e hidratação.'],
    followup:['Litemia 5–7 dias após início ou ajuste, em vale de 12 h.','Depois, litemia a cada 3–6 meses, junto com função renal, TSH e Ca²⁺.','Antecipar exames se desidratação, vômitos, diarreia, febre ou mudança de interação.'],
    copy:'Lítio: basal creatinina/TFGe, Na⁺, K⁺, Ca²⁺, TSH e ECG se >40–50 anos; litemia 12 h, 5–7 dias após início/ajuste, depois a cada 3–6 meses com função renal, TSH e Ca²⁺.',
  },
  clozapine:{
    title:'Clozapina',
    basal:['Hemograma com diferencial e neutrófilos absolutos antes de iniciar.','Peso, PA, glicemia/HbA1c e lipídios.','ECG conforme risco.','Hábito intestinal basal.'],
    followup:['Hemograma semanal nas primeiras 18 semanas e após aumentos nesse período; depois mensal, conforme protocolo brasileiro e bula.','Suspender e avaliar imediatamente se febre, odinofagia ou queda de neutrófilos.','Vigiar miocardite no início: febre, taquicardia persistente, dispneia ou dor torácica.','Monitorar constipação de forma ativa em todos os retornos.','Metabolismo em 3 meses e anual.'],
    copy:'Clozapina: hemograma/neutrófilos basais, semanal por 18 semanas e após aumentos, depois mensal; vigiar miocardite e constipação; metabolismo em 3 meses e anual.',
  },
  valproate:{
    title:'Valproato / divalproato',
    basal:['Hemograma com plaquetas.','TGO/TGP e função hepática.','Peso.'],
    followup:['Repetir hemograma/plaquetas e TGO/TGP no seguimento, em geral em 3–6 meses e depois anualmente, ou antes se sintomas.','Nível sérico quando houver dúvida de adesão, eficácia ou toxicidade.','Confusão nova: investigar hiperamonemia.'],
    copy:'Valproato: hemograma/plaquetas e TGO/TGP basais e no seguimento; nível sérico se indicado; investigar amônia se confusão.',
  },
  carbamazepine:{
    title:'Carbamazepina',
    basal:['Hemograma com plaquetas.','TGO/TGP.','Na⁺ sérico.','Revisar ancestralidade e HLA quando pertinente.'],
    followup:['Hemograma, sódio e função hepática no seguimento, sobretudo nas primeiras semanas e após aumentos.','Nível sérico quando indicado.','Revisar indução enzimática e interações.'],
    copy:'Carbamazepina: hemograma/plaquetas, TGO/TGP e Na⁺ basais e no seguimento; nível sérico quando indicado.',
  },
  oxcarbazepine:{
    title:'Oxcarbazepina',
    basal:['Na⁺ sérico basal.','Hemograma e TGO/TGP conforme risco.','Função renal.'],
    followup:['Na⁺ após início, após ajustes e se houver tiazídico, hiponatremia prévia ou sintomas.','Nível sérico quando indicado.'],
    copy:'Oxcarbazepina: Na⁺ basal e após início/ajustes; hemograma e TGO/TGP conforme risco; nível sérico se indicado.',
  },
  citalopram:{
    title:'Citalopram',
    extraBasal:['ECG/QTc, K⁺ e Mg²⁺ se risco de QTc, cardiopatia, idade avançada com outros fatores ou associação que prolongue QT.','Respeitar o teto de dose da bula no idoso.'],
    extraFollowup:['Repetir ECG/QTc após atingir a dose ou se surgir síncope, palpitação ou novo fármaco de risco.'],
    extraCopy:'Citalopram: além do Na⁺, ECG/QTc se risco de prolongamento de QT.',
  },
  escitalopram:{
    title:'Escitalopram',
    extraBasal:['ECG/QTc, K⁺ e Mg²⁺ se risco de QTc ou associação que prolongue QT.','A exposição aumenta com inibidores de CYP2C19.'],
    extraFollowup:['Repetir ECG/QTc se a dose subir, houver síncope ou nova interação de risco.'],
    extraCopy:'Escitalopram: além do Na⁺, ECG/QTc se risco de prolongamento de QT.',
  },
  agomelatine:{
    title:'Agomelatina',
    basal:['TGO/TGP basais. Não iniciar se houver hepatopatia.'],
    followup:['TGO/TGP em cerca de 3, 6, 12 e 24 semanas e após aumento de dose, conforme bula.'],
    copy:'Agomelatina: TGO/TGP basais e em 3, 6, 12 e 24 semanas; suspender se elevação relevante ou sintomas hepáticos.',
  },
};

function practicalMonitoringPlan(id) {
  const drug=typeof drugs==='object'?drugs[id]:null;
  if(!drug) return null;
  const specific=practicalDrugPlans[id];
  const category=drug.category;
  const classPlan=practicalClassPlans[category]??null;
  const basal=[...(specific?.basal??classPlan?.basal??[])];
  const followup=[...(specific?.followup??classPlan?.followup??[])];
  if(specific?.extraBasal) basal.push(...specific.extraBasal);
  if(specific?.extraFollowup) followup.push(...specific.extraFollowup);
  if(!basal.length && drug.monitor) basal.push(drug.monitor);
  if(!followup.length) followup.push('Reavaliar tolerância, adesão, quedas e o sintoma-alvo após o início e cada ajuste.');
  const title=specific?.title??classPlan?.title??drug.group;
  const copy=[specific?.copy,specific?.extraCopy,!specific?classPlan?.copy:null].filter(Boolean).join(' ')
    || `${drug.name}: ${drug.monitor}`;
  return {id,name:drug.name,title,basal,followup,copy:`${drug.name} — ${copy}`};
}

function practicalMonitoringCopy(id) {
  const plan=practicalMonitoringPlan(id);
  if(!plan) return '';
  return [
    `Plano de monitoramento — ${plan.name}`,
    `Basal: ${plan.basal.join(' ')}`,
    `Seguimento: ${plan.followup.join(' ')}`,
    'Ajustar ao protocolo local, à bula vigente e ao quadro clínico.',
  ].join('\n');
}

function drugHighSeverityHTML(id) {
  const drug=typeof drugs==='object'?drugs[id]:null;
  if(!drug) return '';
  const items=[];
  if(id==='lithium') items.push('Janela terapêutica estreita: desidratação, AINE, IECA/BRA e tiazídico podem precipitar intoxicação. Tremor grosseiro, ataxia, disartria ou confusão exigem suspensão e avaliação imediata.');
  if(id==='clozapine') items.push('Monitorização hematológica obrigatória. Febre ou odinofagia pedem hemograma imediato. Vigiar miocardite no início e constipação grave durante todo o uso.');
  if(['citalopram','escitalopram','haloperidol','ziprasidone'].includes(id)) items.push('Risco de prolongamento de QTc. Evitar associação com outros prolongadores, corrigir K⁺/Mg²⁺ e obter ECG quando houver fator de risco.');
  if(typeof isAntipsychotic==='function' && isAntipsychotic(id)) items.push('Em demência, antipsicóticos aumentam AVC e mortalidade. Em corpos de Lewy ou Parkinson, o risco de reação grave é ainda maior.');
  if(typeof dysphagiaHasDoNotCrush==='function' && dysphagiaHasDoNotCrush(id)) items.push('Há formulação que NÃO deve ser partida ou macerada. Confira o bloco Apresentações e disfagia antes de adaptar a via.');
  if(!items.length) return '';
  return `<aside class="clinical-alert is-critical" role="alert"><span class="severity-badge">Alerta grave</span><ul>${items.map(item=>`<li>${practicalEscape(item)}</li>`).join('')}</ul><p><button type="button" class="button outline" data-open-acute-alerts>Ver condutas em situações graves</button></p></aside>`;
}

function practicalMonitoringHTML(id) {
  const plan=practicalMonitoringPlan(id);
  if(!plan) return '';
  return `<section class="practical-monitor" aria-labelledby="practical-monitor-title-${practicalEscape(id)}">
    <div class="practical-monitor-head">
      <h3 id="practical-monitor-title-${practicalEscape(id)}">Monitoramento prático (exames e ECG)</h3>
      <button type="button" class="button outline" data-copy-monitoring="${practicalEscape(id)}">Copiar plano de monitoramento</button>
    </div>
    <p class="hint">${practicalEscape(plan.title)} · tempos de exame basal e de seguimento para o prontuário.</p>
    <div class="practical-monitor-grid">
      <section><h4>Basal</h4><ul>${plan.basal.map(item=>`<li>${practicalEscape(item)}</li>`).join('')}</ul></section>
      <section><h4>Seguimento</h4><ul>${plan.followup.map(item=>`<li>${practicalEscape(item)}</li>`).join('')}</ul></section>
    </div>
    <p class="copy-status" data-copy-monitoring-status="${practicalEscape(id)}" aria-live="polite"></p>
  </section>`;
}
