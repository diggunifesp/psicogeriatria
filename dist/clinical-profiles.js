const clinicalApplicationNames = {
  depression:'Depressão', sleep:'Insônia', bipolar:'Depressão bipolar', anxiety:'Ansiedade',
  psychosis:'Esquizofrenia / psicose primária', resistant:'Potencialização antidepressiva',
  dysthymia:'Distimia / sintomas depressivos persistentes', negative:'Sintomas negativos da esquizofrenia',
  mania:'Mania bipolar', parkinson:'Psicose na doença de Parkinson',
  resistantPsychosis:'Esquizofrenia resistente', dementiaSleep:'Sono na doença de Alzheimer',
  bpsd:'Agitação / psicose na doença de Alzheimer', pain:'Dor neuropática',
  maintenance:'Manutenção bipolar', hypersomnia:'Sonolência / narcolepsia',
  cognitive:'Doença de Alzheimer · cognição', parkinsonDementia:'Demência associada ao Parkinson',
  apathy:'Apatia na doença de Alzheimer', delirium:'Delirium · situações excepcionais',
  nausea:'Náusea crônica no câncer avançado', smoking:'Cessação do tabagismo',
};
const additionalClinicalApplications = ['psychosis','resistantPsychosis','negative','dysthymia','parkinson','pain','delirium','nausea','smoking'];
conditions.reference = ['Outras aplicações clínicas','Aplicação clínica',additionalClinicalApplications.map(key=>[key,clinicalApplicationNames[key]])];
safety.deliriumReviewed = 'Causas, medidas de suporte e desescalada já avaliadas';
safety.deliriumSevere = 'Sofrimento grave ou risco de dano persiste apesar dessas medidas';

const clinicalProfileKinds = {dose:'Faixas de dose',serum:'Janela sérica',clinical:'Usos e limites',titration:'Titulação e segurança',formulation:'Via e formulação'};
const clinicalProfileStatuses = {est:'Aplicação clínica de referência',lim:'Revisar evidência / indicação local',avoid:'Evitar / cautela geriátrica',mech:'Mecanismo'};
const clinicalProfileColors = {est:'#32665c',lim:'#815321',avoid:'#a13d49',mech:'#76547d'};
const clinicalPriorityLabels = {insomnia:'Insônia',appetite:'Baixo apetite',fatigue:'Fadiga',daytime:'Sonolência diurna',pain:'Dor neuropática'};
const clinicalRiskKeys = {
  'Quedas / ortostase':['falls'], 'QT prolongado':['qt'], 'Polifarmácia':['poly'],
  'Insuficiência renal':['kidney'], 'Constipação / retenção urinária':['retention'],
  'Hipertensão':['pressure'], 'Bradicardia / síncope':['brady'],
  'Opioides / depressores do SNC':['opioids'],
};

function clinicalNumber(value) { return String(value).replace('.',','); }
function clinicalRange(row,profile) {
  if(row.rangeLabel) return row.rangeLabel;
  if(row.greaterThan!==undefined) return `> ${clinicalNumber(row.greaterThan)} mg/dia`;
  if(row.min===null) return 'Sem faixa numérica diferenciadora';
  return clinicalNumber(row.min)+(row.min===row.max?'':'–'+clinicalNumber(row.max))+(profile.kind==='serum'?' mmol/L':' mg/dia');
}
function clinicalRangeContains(row,value) {
  return row.min!==null && (row.greaterThan!==undefined ? value>row.greaterThan&&value<=row.max : value>=row.min&&value<=row.max);
}
function clinicalScale(profile) {
  const min=profile.doses[0],max=profile.doses.at(-1),log=max/min>20;
  return {min,max,log,position(value) {
    const ratio=log?Math.log(value/min)/Math.log(max/min):(value-min)/(max-min);
    return Math.max(0,Math.min(100,ratio*100));
  }};
}
function clinicalStatus(status) { return `<span class="clinical-status ${status}">${clinicalProfileStatuses[status]}</span>`; }
function clinicalProfileReferences(id) {
  return `<div class="clinical-references">${clinicalProfiles[id].references.map(([label,url])=>link(url,label)).join('')}</div>`;
}
function clinicalProfileApplications(id) {
  return [...new Set((clinicalProfiles[id]?.indications??[]).filter(row=>row.status!=='mech').map(row=>row.application))];
}
function clinicalProfileNotices(id,scenario) {
  if(!scenario) return [];
  const profile=clinicalProfiles[id],messages=[];
  for(const caution of profile.cautions) {
    if((clinicalRiskKeys[caution]??[]).some(key=>scenario.risks.has(key))) messages.push('Revisar '+caution.toLowerCase()+'.');
  }
  if(isLewy(scenario.cognition)&&profile.cautions.includes('Parkinsonismo / corpos de Lewy')) messages.push('Parkinson / corpos de Lewy: revisar sensibilidade motora e disautonomia.');
  if(isDementia(scenario.cognition)&&['ap1','ap2'].includes(drugs[id].category)) messages.push('Demência: antipsicóticos aumentam o risco de AVC e mortalidade; definir alvo, prazo e reavaliação.');
  if(scenario.condition==='bpsd') messages.push('Investigar dor, delirium, ambiente e necessidades não atendidas antes de considerar tratamento do comportamento.');
  const blocks=medicationExclusions(id,scenario.cognition,scenario.risks,{apUse:'specialist'});
  messages.push(...blocks.map(item=>item.reason),...medicationPrecautions(id,scenario.risks,scenario.cognition));
  return [...new Set(messages)];
}
function clinicalContextHTML(id,scenario) {
  if(!scenario) return '';
  const profile=clinicalProfiles[id];
  const priorities=[...scenario.targets].map(key=>clinicalPriorityLabels[key]).filter(Boolean);
  const good=profile.tags.filter(tag=>priorities.includes(tag));
  const caution=profile.riskTags.filter(tag=>priorities.includes(tag));
  const notices=clinicalProfileNotices(id,scenario);
  const context=[scenario.condition==='reference'?clinicalApplicationNames[scenario.subtype]:conditions[scenario.condition]?.[0],cognition[scenario.cognition]].filter(Boolean).join(' · ');
  return `<section class="clinical-context"><h3>Contexto do cenário</h3><p>${escapeHTML(context)}</p>
    ${good.length?`<p><strong>Característica pertinente: ${escapeHTML(good.join(', '))}.</strong> ${escapeHTML(profile.strength)}</p>`:''}
    ${caution.length?`<p><strong>Revisar prioridade:</strong> ${escapeHTML(caution.join(', '))}.</p>`:''}
    ${notices.length?`<ul>${notices.map(message=>`<li>${escapeHTML(message)}</li>`).join('')}</ul>`:''}</section>`;
}
function clinicalPertinenceHTML(id,scenario) {
  if(!scenario) return '';
  const profile=clinicalProfiles[id];
  const priorities=[...scenario.targets].map(key=>clinicalPriorityLabels[key]).filter(Boolean);
  const good=profile.tags.filter(tag=>priorities.includes(tag));
  const caution=profile.riskTags.filter(tag=>priorities.includes(tag));
  if(!good.length && !caution.length) return '';
  return `<section class="clinical-context"><h3>Pertinência neste cenário</h3>
    ${good.length?`<p><strong>Característica pertinente: ${escapeHTML(good.join(', '))}.</strong> ${escapeHTML(profile.strength)}</p>`:''}
    ${caution.length?`<p><strong>Revisar prioridade:</strong> ${escapeHTML(caution.join(', '))}.</p>`:''}</section>`;
}
function clinicalProfileCardLink(id) {
  const profile=clinicalProfiles[id];
  return profile?`<button type="button" class="clinical-profile-link" data-drug="${id}" data-drug-tab="dose">${clinicalProfileKinds[profile.kind]}</button>`:'';
}
function clinicalIndicationHTML(row,profile) {
  return `<article class="clinical-indication">${clinicalStatus(row.status)}<h4>${escapeHTML(row.label)}</h4><p class="clinical-range">${escapeHTML(clinicalRange(row,profile))}</p><p>${escapeHTML(row.detail)}</p></article>`;
}
function clinicalThresholdHTML(id,value) {
  const profile=clinicalProfiles[id],scale=clinicalScale(profile);
  const ticks=scale.log?[...new Set([scale.min,...[.25,.5,.75].map(fraction=>profile.doses.reduce((a,b)=>Math.abs(scale.position(b)-fraction*100)<Math.abs(scale.position(a)-fraction*100)?b:a)),scale.max])]:[scale.min,(scale.min+scale.max)/2,scale.max];
  return `<div class="clinical-threshold-axis"><span>${profile.kind==='serum'?'Litemia · mmol/L':'Efeito / indicação · mg/dia'}${scale.log?' · escala logarítmica':''}</span><div class="clinical-axis-track">${ticks.map(tick=>`<span style="left:${scale.position(tick)}%">${clinicalNumber(Math.round(tick*100)/100)}</span>`).join('')}</div></div>`+
    profile.indications.filter(row=>row.min!==null).map((row,index)=>{
      const start=scale.position(row.greaterThan??row.min),width=scale.position(row.max)-start;
      const active=clinicalRangeContains(row,value),past=value>row.max;
      return `<div class="clinical-threshold-row" style="--clinical-band:${clinicalProfileColors[row.status]}">
        <button type="button" class="clinical-threshold-label" data-clinical-threshold="${row.min}" aria-label="Selecionar referência de ${escapeHTML(row.label)}: ${escapeHTML(clinicalRange(row,profile))}">${escapeHTML(row.label)}<small>${escapeHTML(clinicalRange(row,profile))}</small><span class="clinical-threshold-state">${active?'Dentro da faixa de referência':'Fora da faixa de referência'}</span></button>
        <div class="clinical-threshold-track" aria-hidden="true">${row.min===row.max?`<i class="clinical-threshold-point ${active?'active':''}" style="left:${start}%"></i>`:`<i class="clinical-threshold-band ${active?'active':past?'past':''}" style="left:${start}%;width:${width}%"></i>`}<i class="clinical-threshold-cursor" style="left:${scale.position(value)}%"></i></div></div>`;
    }).join('');
}
function clinicalDoseSelectionHTML(id,value) {
  const profile=clinicalProfiles[id];
  const rows=profile.indications.filter(row=>row.status!=='mech'&&clinicalRangeContains(row,value));
  const nonNumeric=profile.indications.filter(row=>row.status!=='mech'&&row.min===null);
  return `<h3>${profile.kind==='serum'?'Faixas séricas na referência selecionada':'Usos na dose de referência selecionada'}</h3>${rows.map(row=>clinicalIndicationHTML(row,profile)).join('')||`<p class="clinical-warning">${profile.kind==='serum'?'Fora das faixas de manutenção representadas. A figura não define toxicidade nem alvo de mania aguda.':'Nenhuma aplicação clínica de referência cadastrada nesta dose. Isso não exclui outras indicações; consulte a ficha e a bula.'}</p>`}${nonNumeric.length?`<h3>Aplicações sem faixa numérica diferenciadora</h3>${nonNumeric.map(row=>clinicalIndicationHTML(row,profile)).join('')}`:''}`;
}
function clinicalDosePanel(id) {
  const profile=clinicalProfiles[id],numeric=profile.doses.length>0;
  const serum=profile.kind==='serum',initialIndex=serum?profile.doses.indexOf(.4):0;
  const value=profile.doses[initialIndex];
  const steps=profile.steps.length?`<div class="clinical-pathway">${profile.steps.map(([title,body])=>`<section><h4>${escapeHTML(title)}</h4><p>${escapeHTML(body)}</p></section>`).join('')}</div>`:'';
  const displayUnit=serum?' mmol/L':' mg/dia';
  return `<section class="clinical-dose-panel" data-clinical-profile="${id}">
    ${numeric?`<div class="clinical-dose-control"><div><label for="clinical-dose-slider">${serum?'Litemia de referência':'Dose diária de referência'}</label><output id="clinical-dose-value" for="clinical-dose-slider">${clinicalNumber(value)+displayUnit}</output></div>
      <input id="clinical-dose-slider" type="range" min="0" max="${profile.doses.length-1}" step="1" value="${initialIndex}" aria-valuetext="${clinicalNumber(value)+displayUnit}" aria-describedby="clinical-dose-help">
      <div class="clinical-slider-ticks">${[0,Math.floor((profile.doses.length-1)/2),profile.doses.length-1].map(index=>`<span style="left:${index/(profile.doses.length-1)*100}%">${clinicalNumber(profile.doses[index])}</span>`).join('')}</div></div>
      <div class="clinical-dose-grid"><div class="clinical-chart"><div id="clinical-thresholds">${clinicalThresholdHTML(id,value)}</div><div class="clinical-legend">${Object.entries(clinicalProfileStatuses).map(([key,label])=>`<span><i style="background:${clinicalProfileColors[key]}"></i>${label}</span>`).join('')}</div><p id="clinical-dose-help" class="hint">${serum?'Consenso de manutenção bipolar por idade. Não calcula dose oral nem estabelece limites absolutos de toxicidade.':'As bandas mostram faixas publicadas e se sobrepõem. Não representam receptores que ligam ou desligam nem probabilidade de resposta.'}</p></div>
      <div id="clinical-dose-uses" class="clinical-dose-uses" aria-live="polite">${clinicalDoseSelectionHTML(id,value)}</div></div>`:
      `${steps}<p class="clinical-note">Este perfil descreve ${profile.kind==='formulation'?'características das formulações':profile.kind==='titration'?'etapas de titulação e segurança':'aplicações clínicas'}. Não há limiar numérico que diferencie os usos nesta ficha.</p>${profile.indications.map(row=>clinicalIndicationHTML(row,profile)).join('')}`}
    <p class="clinical-note">${escapeHTML(profile.note)}</p><aside class="clinical-alert is-high" role="alert"><span class="severity-badge">Atenção clínica</span><p class="clinical-warning">${escapeHTML(profile.warning)}</p></aside>
    <details class="clinical-all-uses"><summary>Todos os usos e limites da ficha</summary>${profile.indications.map(row=>clinicalIndicationHTML(row,profile)).join('')}</details>
    <p class="hint">${serum?'Litemia não é dose em mg. A coleta, função renal, idade e interações precisam ser interpretadas em conjunto.':'Faixas em adultos ou estudos específicos; não são doses iniciais nem metas de titulação geriátrica. Confira indicação, formulação e bula brasileira.'}</p></section>`;
}
function clinicalFollowupPanel(id) {
  const profile=clinicalProfiles[id],augmentation=['trazodone','mirtazapine','venlafaxine','bupropion','sertraline','duloxetine','escitalopram'].includes(id);
  return `<div class="clinical-followup-grid"><section><h3>O que acompanhar</h3><p>${escapeHTML(profile.monitor)}</p></section><section><h3>Diante de resposta insuficiente</h3><p>${escapeHTML(profile.review)}</p>${augmentation?`<button type="button" class="button outline" data-clinical-augmentation="${id}">Avaliar associação a este antidepressivo</button>`:''}</section><section><h3>Quando reavaliar</h3><p>${escapeHTML(profile.timing)}</p></section><section><h3>Associações e interações</h3><p>${escapeHTML(profile.interactions)}</p><p class="hint">Pontos seletivos; confira também os demais medicamentos em uso.</p></section></div>
    <h3>Particularidades clínicas</h3><p>${escapeHTML(profile.note)}</p>
    ${['quetiapine','venlafaxine'].includes(id)?'<details class="clinical-all-uses"><summary>Como interpretar estudos de ocupação cerebral</summary><p>PET significa tomografia por emissão de pósitrons. A ocupação de um receptor ou transportador descreve ligação ao alvo; não mede diretamente eficácia, resposta individual ou um ponto de troca entre indicações.</p></details>':''}
    <h3>Evidências e limites</h3><p class="hint">Stahl, 8ª edição (2024), pp. ${escapeHTML(profile.stahlPages)}. As referências específicas complementam o guia; evidência adulta e uso off-label são identificados nos usos da ficha.</p>${clinicalProfileReferences(id)}`;
}
function fichaTabAlias(key) {
  return {profile:'resumo',dose:'resumo',followup:'monitoramento',details:'apresentacoes'}[key]||key||'resumo';
}
function drugHasHighSeverity(id) {
  return typeof drugHighSeverityHTML==='function' && Boolean(drugHighSeverityHTML(id));
}
function fichaSafetyStripHTML(id) {
  if(!drugHasHighSeverity(id) && !(typeof dysphagiaHasDoNotCrush==='function' && dysphagiaHasDoNotCrush(id))) return '';
  return `<p class="ficha-safety-strip"><span class="safety-dot" aria-hidden="true"></span><span>Alerta grave neste fármaco.</span> <button type="button" class="text-link" data-ficha-jump="seguranca">Ver segurança</button></p>`;
}
function fichaTabsHTML(panels,labels,{alertTab=''}={}) {
  const keys=Object.keys(panels).filter(key=>String(panels[key]??'').trim());
  if(!keys.length) return '';
  return `<div class="clinical-tabs" role="tablist" aria-label="Conteúdo da ficha">${keys.map((key,index)=>`<button type="button" role="tab" id="clinical-tab-${key}" aria-controls="clinical-panel-${key}" aria-selected="${index===0}" tabindex="${index===0?0:-1}" data-clinical-tab="${key}">${labels[key]}${alertTab===key?'<span class="tab-alert-dot" aria-label="Alerta grave"></span>':''}</button>`).join('')}</div>${keys.map((key,index)=>`<section class="clinical-tab-panel" id="clinical-panel-${key}" role="tabpanel" aria-labelledby="clinical-tab-${key}" ${index===0?'':'hidden'}>${panels[key]}</section>`).join('')}`;
}
function clinicalProfileDialog(id,original,scenario,extras={}) {
  const profile=clinicalProfiles[id];
  const radar=extras.radar || (drugs[id]?.profile?renderIndividualRadar(id):'');
  const high=typeof drugHighSeverityHTML==='function'?drugHighSeverityHTML(id):'';
  const dysphagia=typeof dysphagiaSheetHTML==='function'?dysphagiaSheetHTML(id):'';
  const monitoring=typeof practicalMonitoringHTML==='function'?practicalMonitoringHTML(id):'';
  const actions=typeof drugQuickActionsHTML==='function'?drugQuickActionsHTML(id):'';
  const crush=typeof dysphagiaHasDoNotCrush==='function' && dysphagiaHasDoNotCrush(id);
  const resumo=[
    fichaSafetyStripHTML(id),
    profile?clinicalPertinenceHTML(id,scenario):'',
    extras.resumoLead||'',
    profile?`<div class="clinical-profile-summary"><section><h3>Características que podem favorecer a consideração</h3><p>${escapeHTML(profile.strength)}</p></section><section><h3>Pontos de atenção</h3><p>${escapeHTML(profile.warning)}</p></section></div>`:'',
    profile?clinicalDosePanel(id):'',
    radar,
    radar?'<p class="hint">O radar é qualitativo e permanece independente da dose de referência.</p>':'',
    actions,
  ].filter(Boolean).join('');
  const apresentacoes=[dysphagia,original].filter(Boolean).join('');
  const monitoramento=[monitoring,extras.monitoramentoLead||'',profile?clinicalFollowupPanel(id):''].filter(Boolean).join('');
  const seguranca=[
    high,
    extras.segurancaLead||'',
    profile?`<aside class="clinical-alert is-high" role="alert"><span class="severity-badge">Atenção clínica</span><p>${escapeHTML(profile.warning)}</p></aside>`:'',
  ].filter(Boolean).join('');
  const panels={resumo,apresentacoes,monitoramento,seguranca};
  const labels={resumo:profile?'Resumo e doses':'Resumo',apresentacoes:'Apresentações',monitoramento:'Monitoramento',seguranca:'Segurança'};
  return fichaTabsHTML(panels,labels,{alertTab:high||crush?'seguranca':''});
}
function drugFichaHTML(id,extras={}) {
  return clinicalProfileDialog(id,extras.original||'',extras.scenario||null,extras);
}
function activateClinicalProfileTab(key,{focus=false}={}) {
  const resolved=fichaTabAlias(key);
  const button=document.querySelector(`[data-clinical-tab="${resolved}"]`)||document.querySelector('[data-clinical-tab]');
  if(!button) return;
  for(const tab of document.querySelectorAll('[data-clinical-tab]')) {
    const active=tab===button;
    tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;
    const panel=document.getElementById(tab.getAttribute('aria-controls'));
    if(panel) panel.hidden=!active;
  }
  if(typeof drugDialogContent!=='undefined' && drugDialogContent) drugDialogContent.scrollTop=0;
  if(key==='dose') document.getElementById('clinical-dose-slider')?.scrollIntoView({block:'nearest'});
  if(focus) button.focus();
}
function updateClinicalDose(index) {
  const root=document.querySelector('[data-clinical-profile]');
  if(!root) return;
  const id=root.dataset.clinicalProfile,profile=clinicalProfiles[id];
  const bounded=Math.max(0,Math.min(profile.doses.length-1,Math.round(index))),value=profile.doses[bounded];
  if(!Number.isFinite(value)) return;
  const text=clinicalNumber(value)+(profile.kind==='serum'?' mmol/L':' mg/dia');
  const input=$('clinical-dose-slider');input.value=bounded;input.setAttribute('aria-valuetext',text);
  $('clinical-dose-value').textContent=text;
  $('clinical-thresholds').innerHTML=clinicalThresholdHTML(id,value);
  $('clinical-dose-uses').innerHTML=clinicalDoseSelectionHTML(id,value);
}
function clinicalReferencePlan(scenario) {
  const result={rows:[],excluded:[],notice:'Aplicações de referência, em ordem alfabética. As faixas vêm de adultos ou estudos específicos e não são doses iniciais geriátricas. Revise evidência, indicação e contexto.'};
  if(!scenario.cognition||!additionalClinicalApplications.includes(scenario.subtype)||scenario.safety.has('crisis')) return result;
  if(scenario.subtype==='delirium'&&(!scenario.safety.has('deliriumReviewed')||!scenario.safety.has('deliriumSevere'))) {
    result.notice='No delirium, tratar causas e usar medidas de suporte e desescalada primeiro. A discussão farmacológica excepcional exige sofrimento grave ou risco persistente; confirme os dois critérios de segurança.';
    return result;
  }
  for(const [id,profile] of Object.entries(clinicalProfiles)) {
    const rows=profile.indications.filter(row=>row.application===scenario.subtype&&row.status!=='mech');
    if(!rows.length) continue;
    const blocks=medicationExclusions(id,scenario.cognition,scenario.risks,{apUse:'specialist'});
    if(blocks.length) {result.excluded.push({id,reasons:blocks.map(item=>item.reason)});continue;}
    for(const row of rows) {
      if(row.status==='avoid') result.excluded.push({id,reasons:[row.detail]});
      else result.rows.push({id,row});
    }
  }
  result.rows.sort((a,b)=>drugs[a.id].name.localeCompare(drugs[b.id].name,'pt-BR'));
  return result;
}
function renderClinicalReferenceResults(scenario) {
  if(scenario.safety.has('crisis')) return null;
  const plan=clinicalReferencePlan(scenario),complete=Boolean(scenario.cognition&&scenario.subtype);
  const cards=plan.rows.map(({id,row})=>`<article class="panel clinical-reference-card"><div class="drug-head"><div><button type="button" class="drug-name" data-drug="${id}">${escapeHTML(drugs[id].name)}</button><span class="drug-class">${escapeHTML(drugs[id].group)}</span></div>${clinicalProfileCardLink(id)}</div>${clinicalStatus(row.status)}<h3>${escapeHTML(row.label)}</h3><p class="clinical-range">${escapeHTML(clinicalRange(row,clinicalProfiles[id]))}</p><p>${escapeHTML(row.detail)}</p>${clinicalContextHTML(id,scenario)}<p class="hint">Stahl, pp. ${escapeHTML(clinicalProfiles[id].stahlPages)} · referências completas na ficha.</p><div class="badges">${accessCost(id)}</div></article>`).join('');
  return `<section class="context info"><div><strong>${complete?clinicalApplicationNames[scenario.subtype]:'Selecione a aplicação e o perfil cognitivo'}</strong><p>${escapeHTML(plan.notice)}</p></div></section>${complete?`<div class="clinical-reference-results">${cards||'<section class="panel empty">Nenhuma opção disponível com os critérios informados. Revise o contexto e os limites abaixo.</section>'}</div>${cards?'<p class="hint">* Preço de referência para 1 unidade/dia, na apresentação cotada. Não estima o custo das faixas de dose acima. Confira apresentação, data e condições na ficha.</p>':''}`:''}${plan.excluded.length?`<details class="panel clinical-reference-exclusions" open><summary>Opções afastadas pelos riscos ou pela cautela geriátrica</summary><ul>${plan.excluded.map(({id,reasons})=>`<li><strong>${escapeHTML(drugs[id].name)}.</strong> ${reasons.map(escapeHTML).join(' ')} <button type="button" class="clinical-profile-link" data-drug="${id}" data-drug-tab="dose">Consultar limites na ficha</button></li>`).join('')}</ul></details>`:''}`;
}
function initClinicalProfiles() {
  $('drug-application').innerHTML=dropdown(Object.entries(clinicalApplicationNames),'Todas as aplicações','');
  $('drug-application').addEventListener('change',renderCatalog);
  drugDialogContent.addEventListener('input',event=>{
    if(event.target.id==='clinical-dose-slider') updateClinicalDose(Number(event.target.value));
  });
  drugDialogContent.addEventListener('click',event=>{
    const jump=event.target.closest('[data-ficha-jump]');
    if(jump) {activateClinicalProfileTab(jump.dataset.fichaJump,{focus:true});return;}
    const tab=event.target.closest('[data-clinical-tab]');
    if(tab) {activateClinicalProfileTab(tab.dataset.clinicalTab);return;}
    const threshold=event.target.closest('[data-clinical-threshold]');
    if(threshold) {
      const profile=clinicalProfiles[threshold.closest('[data-clinical-profile]').dataset.clinicalProfile];
      const value=Number(threshold.dataset.clinicalThreshold);
      updateClinicalDose(profile.doses.reduce((best,dose,index)=>Math.abs(dose-value)<Math.abs(profile.doses[best]-value)?index:best,0));
      $('clinical-dose-slider').focus({preventScroll:true});return;
    }
    const augmentation=event.target.closest('[data-clinical-augmentation]');
    if(augmentation) {
      $('combo-context').value='unipolar';refreshAssociationContext();
      $('combo-base').value=augmentation.dataset.clinicalAugmentation;
      $('combo-cog').value=drugDialogScenario?.cognition||'';
      for(const input of $('combo-form').querySelectorAll('[name="vulnerability"],[name="residual"]')) {
        input.checked=Boolean((input.name==='vulnerability'?drugDialogScenario?.risks:drugDialogScenario?.targets)?.has(input.value));
      }
      $('combo-form').querySelector('[name="opioids"]').checked=Boolean(drugDialogScenario?.risks.has('opioids'));
      renderCombination();drugDialog.close();window.location.hash='associacoes';$('combo-stage').focus();
    }
  });
  drugDialogContent.addEventListener('keydown',event=>{
    const tab=event.target.closest('[data-clinical-tab]');
    if(!tab||!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
    const tabs=[...drugDialogContent.querySelectorAll('[data-clinical-tab]')],index=tabs.indexOf(tab);
    const next=event.key==='Home'?0:event.key==='End'?tabs.length-1:(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    event.preventDefault();activateClinicalProfileTab(tabs[next].dataset.clinicalTab,{focus:true});
  });
}
