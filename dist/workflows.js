const drugChoices=Object.entries(drugs).sort(([,a],[,b])=>a.name.localeCompare(b.name,'pt-BR')).map(([id,d])=>[id,d.name]);
const selectors={
  'combo-context':[Object.entries(associationContexts),'Selecione'],
  'combo-stage':[Object.entries(combinationStages),'Selecione'],
  'combo-cog':[Object.entries(cognition),'Selecione'],
  'combo-base':[[],'Selecione o problema primeiro'],
  'combo-adequacy':[Object.entries(associationAdequacy),'Selecione'],
  'combo-trials':[[['0','Nenhuma anterior'],['1','Uma tentativa'],['2','Duas tentativas'],['3','Três ou mais']],'Não informado'],
};
for(const [id,args] of Object.entries(selectors)) $(id).innerHTML=dropdown(...args);
$('combo-symptoms').innerHTML=chips('residual',Object.fromEntries(['fatigue','insomnia','appetite','anxiety','daytime','hyperphagia'].map(id=>[id,targets[id]])),new Set());
$('combo-risks').innerHTML=chips('vulnerability',{...risks,bipolar:'História de mania ou hipomania'},new Set());
$('combo-bipolar-history').innerHTML=chips('bipolarHistory',associationBipolarHistory,new Set());

function refreshAssociationContext() {
  const context=$('combo-context').value;
  const base=$('combo-base').value;
  const choices=drugChoices.filter(([id])=>associationBaseIds(context).includes(id));
  $('combo-base').innerHTML=dropdown(context?choices:[],context?'Selecione':'Selecione o problema primeiro',base);
  $('combo-base').disabled=!context;
  const showAdequacy=['unipolar','bipolar2'].includes(context);
  $('combo-adequacy-field').hidden=!showAdequacy;
  $('combo-adequacy').disabled=!showAdequacy;
  $('combo-adequacy').value='';
  $('combo-history-field').hidden=context!=='unipolar';
  for(const id of ['combo-weeks','combo-trials']) {
    $(id).disabled=context!=='unipolar';
    $(id).value='';
  }
  const showBipolar=['bipolar1','bipolar2'].includes(context);
  $('combo-bipolar-field').hidden=!showBipolar;
  for(const input of $('combo-bipolar-field').querySelectorAll('input')) {
    input.disabled=!showBipolar;
    if(!showBipolar) input.checked=false;
  }
  $('combo-stage').value='';
}

function setSwitchMode(mode,from='',operation='switch') {
  const selected=typeof switchGuideModeFallback==='function'?switchGuideModeFallback(mode,from):(Object.hasOwn(switchGuideModes,mode)?mode:'antidepressant');
  const meta=switchGuideModes[selected]??switchGuideModes.antidepressant;
  const {heading,button,prompt}=switchGuideOperations.switch;
  if($('switch-mode')) $('switch-mode').value=selected;
  if($('switch-operation')) $('switch-operation').value='switch';
  for(const item of document.querySelectorAll('[data-switch-mode]')) {
    const active=item.dataset.switchMode===selected;
    item.classList.toggle('is-active',active);
    item.setAttribute('aria-pressed',String(active));
  }
  if($('switch-heading')) $('switch-heading').textContent=meta.heading??heading;
  if($('switch-hint')) {
    $('switch-hint').textContent=meta.hint??prompt;
    $('switch-hint').hidden=false;
  }
  if($('switch-submit')) $('switch-submit').textContent=button;
  $('switch-fields')?.classList.remove('single');
  if($('switch-arrow')) $('switch-arrow').hidden=false;

  const catalog=switchGuideCatalog[selected]??switchGuideCatalog.antidepressant;
  const choices=switchGuideChoice(catalog);
  const selectedFrom=catalog.includes(from)?from:'';
  if($('switch-from-label')) $('switch-from-label').textContent=meta.from;
  if($('switch-to-label')) $('switch-to-label').textContent=meta.to;
  if($('switch-to-field')) $('switch-to-field').hidden=false;
  if($('switch-to')) $('switch-to').disabled=false;
  if($('switch-from')) $('switch-from').innerHTML=dropdown(choices,'Selecione',selectedFrom);
  if($('switch-to')) $('switch-to').innerHTML=dropdown(choices,'Selecione','');
  renderSwitch();
}

function switchDeprescribingGuideId() {
  const mode=$('switch-mode')?.value;
  return mode==='antipsychotic'?'antipsychotic':'antidepressant';
}

function openSwitchDeprescribing() {
  const guideId=switchDeprescribingGuideId();
  const from=$('switch-from')?.value??'';
  if(typeof openDeprescribingGuide==='function') openDeprescribingGuide(guideId,from);
  else location.hash='desprescricao';
}

const regimenLimit=6;
function addRegimenDrug(key,selected='',focus=false) {
  const container=$(key+'-current');
  if(container.children.length>=regimenLimit) return;
  const row=document.createElement('div');
  row.className='regimen-row';
  row.innerHTML=`<div class="regimen-medication"><select name="current" aria-label="Psicotrópico do esquema">${dropdown(drugChoices,'Selecione um medicamento',selected)}</select></div>
    <button type="button" class="button outline" data-remove-drug="${key}" aria-label="Remover este medicamento">×</button>`;
  container.append(row);
  updateRegimen(key);
  if (focus) row.querySelector('select').focus();
}
function updateRegimen(key) {
  const container=$(key+'-current');
  document.querySelector(`[data-add-drug="${key}"]`).disabled=container.children.length>=regimenLimit;
  [...container.querySelectorAll('[name="current"]')].forEach((el,i)=>el.setAttribute('aria-label',`Psicotrópico ${i+1} do esquema`));
}
function showAlertList(items,title='Pontos de interação e segurança') {
  return items.length ? `<section class="panel summary"><h2 class="summary-title">${title}</h2><div class="alert-list">${items.map(({kind,text})=>`<div class="context ${kind}">${text}</div>`).join('')}</div>${sourceLinks(['maudsley','beers','bula'])}</section>` : '';
}
function workflowBanner(title,text,kind='info') {
  return `<section class="context ${kind}" role="status"><span class="context-icon" aria-hidden="true">${kind==='info'?'i':'!'}</span><div><strong>${title}</strong><p>${text}</p></div></section>`;
}

function renderSwitch() {
  const form=new FormData($('switch-form'));
  const mode=typeof switchGuideModeFallback==='function'?switchGuideModeFallback(form.get('mode'),form.get('from')):form.get('mode');
  const plan=switchGuidePlan(mode,'switch',form.get('from'),form.get('to'));
  if(!plan){
    const prompt=switchGuideModes[mode]?.prompt??switchGuideOperations.switch.prompt;
    $('switch-result').innerHTML=`<section class="panel empty">${prompt}</section>`;
    return;
  }
  const symbols={stop:'−',down:'↓',start:'↑',adjust:'↕',monitor:'•',alert:'!'};
  const stepText=item=>{
    const separator=item.indexOf(' · ');
    if(separator<0) return escapeHTML(item);
    return `<strong>${escapeHTML(item.slice(0,separator))}</strong> · ${escapeHTML(item.slice(separator+3))}`;
  };
  const actions=plan.actions?.length?`<div class="switch-guide-actions">${plan.actions.map(action=>`<article class="switch-guide-action ${action.tone}"><span class="switch-guide-symbol" aria-hidden="true">${symbols[action.tone]}</span><div><h3>${escapeHTML(action.title)}</h3><ul>${action.items.map(item=>`<li>${stepText(item)}</li>`).join('')}</ul></div></article>`).join('')}</div>`:'';
  const cautions=plan.cautions?.length?`<aside class="switch-guide-cautions"><strong>Pontos de atenção da referência</strong><ul>${plan.cautions.map(item=>`<li>${escapeHTML(item)}</li>`).join('')}</ul></aside>`:'';
  const message=plan.message?`<p class="switch-guide-message">${escapeHTML(plan.message)}</p>`:'';
  const notice=plan.notice?`<p class="switch-guide-notice ${plan.kind}">${escapeHTML(plan.notice)}</p>`:'';
  const groups=plan.groups?.length?`<p class="switch-guide-groups">${escapeHTML(plan.groups.join(' '))}</p>`:'';
  const url=plan.url??sources[plan.table]?.[1];
  const label=plan.table?'Abrir a tabela do Psychiatrienet':plan.adapted?'Roteiro de venlafaxina no Psychiatrienet':'Roteiro original no Psychiatrienet';
  const reviewed=plan.reviewedOn?`<span class="hint">Resumo conferido em ${escapeHTML(plan.reviewedOn)}</span>`:'';
  const reference=url?`<div class="switch-guide-source sources">${link(url,label)}${reviewed}</div>`:'';
  const safetyRefs=plan.refs?.length?sourceLinks(plan.refs):'';
  const note=plan.url||plan.actions?.length?'<p class="switch-guide-note">Orientação de referência para profissionais. Individualize indicação, dose, ritmo e formulação conforme fragilidade, tolerância e interações.</p>':'';
  const guidance=plan.referenceOnly?`<details class="switch-guide-reference-only"><summary>Roteiro do Psychiatrienet para conferência</summary>${actions}${cautions}</details>`:actions+cautions;
  $('switch-result').innerHTML=`<section class="panel switch-guide-card ${plan.kind}"><header class="switch-guide-header">${plan.eyebrow?`<span class="eyebrow">${escapeHTML(plan.eyebrow)}</span>`:''}<h2>${escapeHTML(plan.title)}</h2></header>${message}${notice}${guidance}${groups}${reference}${safetyRefs}${note}</section>`;
}
function associationPairGuidanceHTML(items) {
  if(!items?.length) return '';
  return items.map(item=>{
    const sections=[
      item.discouraged?['Associação desaconselhada',['O Psychiatrienet desaconselha manter este par fora de uma sobreposição breve, como durante uma troca.']]:[],
      item.adjust?.length?['Ajuste de dose',item.adjust]:[],
      item.add?.length?['Introdução',item.add]:[],
      item.monitor?.length?['Monitorização',item.monitor]:[],
      item.caution?.length?['Cuidados do par',item.caution]:[],
    ].filter(section=>section.length);
    return `<aside class="association-pair-guidance"><strong>Ajuste e monitoramento do par · Psychiatrienet</strong><p>${escapeHTML(item.title)}</p>${sections.map(([title,lines])=>`<h3>${escapeHTML(title)}</h3><ul>${lines.map(text=>`<li>${escapeHTML(text)}</li>`).join('')}</ul>`).join('')}${item.url?`<p class="hint"><a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Roteiro original no Psychiatrienet</a></p>`:''}</aside>`;
  }).join('');
}

function renderCombination() {
  const f=new FormData($('combo-form'));
  const flags=new Set(f.getAll('vulnerability'));
  if(f.has('opioids')) flags.add('opioids');
  const ids=[...new Set(f.getAll('current').filter(Boolean))];
  $('combo-risk-count').textContent=flags.size?`(${flags.size})`:'';
  $('combo-medication-count').textContent=ids.length?`(${ids.length})`:'';
  if(!$('combo-weeks').validity.valid) {
    $('combo-result').innerHTML=workflowBanner('Confira o tempo informado','O número de semanas deve ser um valor entre 0 e 1000.','warn');
    return;
  }
  const input={context:f.get('context'),base:f.get('base'),stage:f.get('stage'),cog:f.get('cog'),
    adequacy:f.get('adequacy'),weeks:f.get('weeks')??'',trials:f.get('trials')??'',
    symptoms:new Set(f.getAll('residual')),risks:flags,bipolarHistory:new Set(f.getAll('bipolarHistory')),
    bipolarReviewed:f.has('bipolarReviewed'),ids,opioids:flags.has('opioids'),urgent:f.has('urgent')};
  const plan=associationPlan(input);
  const complete=input.context&&input.base&&input.stage&&input.cog;
  const caseSummary=complete?`<div class="association-case"><strong>${escapeHTML(drugs[input.base].name)}</strong><span>${escapeHTML(associationContexts[input.context])}</span><span>${escapeHTML(combinationStages[input.stage])} · ${escapeHTML(cognition[input.cog])}</span></div>`:'';
  const notes=plan.notes.length?`<ul class="association-notes">${plan.notes.map(note=>`<li>${escapeHTML(note)}</li>`).join('')}</ul>`:'';
  const banner=`<section class="panel association-summary ${plan.kind}">${caseSummary}<h2>${escapeHTML(plan.title)}</h2><p>${escapeHTML(plan.text)}</p>${notes}</section>`;
  const actions=plan.options.map(card=>`<article class="panel association-option">
    <header><span class="association-evidence-label">${escapeHTML(card.evidence)}</span><h2>${escapeHTML(card.title)}</h2><span class="association-sus-status ${card.access.status}" aria-label="Acesso de ${escapeHTML(drugs[card.id].name)} pelo SUS">${escapeHTML(card.access.label)}</span><p>${escapeHTML(card.why)}</p></header>
    <dl><div class="association-sus-detail"><dt>Acesso de ${escapeHTML(drugs[card.id].name)} pelo SUS</dt><dd>${escapeHTML(card.access.detail)}</dd></div><div><dt>O que pode agregar</dt><dd>${escapeHTML(card.gain)}</dd></div><div><dt>Cuidados e efeitos adversos</dt><dd>${escapeHTML(card.risk)}</dd></div>
    <div><dt>O que monitorar</dt><dd>${escapeHTML(card.monitor)}</dd></div><div><dt>Quando reavaliar</dt><dd>${escapeHTML(card.review)}</dd></div></dl>
    ${card.warnings.length?`<aside class="association-warnings"><strong>Para o perfil informado</strong><ul>${card.warnings.map(text=>`<li>${escapeHTML(text)}</li>`).join('')}</ul></aside>`:''}
    ${associationPairGuidanceHTML(card.pairGuidance)}
    <footer><button class="button outline" type="button" data-drug="${card.id}">Ficha de ${escapeHTML(drugs[card.id].name)}</button>
    <details class="association-references"><summary>Referências</summary>${sourceLinks([...card.refs,...card.access.refs])}</details></footer></article>`).join('');
  const exclusions=plan.excluded.length?`<details class="panel association-exclusions"><summary>Por que algumas opções foram afastadas?</summary><ul>${plan.excluded.map(([id,reason])=>`<li><strong>${escapeHTML(drugs[id].name)}</strong> · ${escapeHTML(reason)}</li>`).join('')}</ul></details>`:'';
  const alerts=plan.alerts.length?`<section class="panel association-alerts"><h2>Cuidados com o esquema em uso</h2>${plan.alerts.map(item=>workflowBanner('Atenção',escapeHTML(item.text),item.kind)).join('')}</section>`:'';
  const regimenPairs=plan.regimenPairGuidance?.length?`<section class="panel association-pair-block">${associationPairGuidanceHTML(plan.regimenPairGuidance)}</section>`:'';
  const refs=!plan.options.length&&plan.refs.length?`<details class="panel association-exclusions"><summary>Referências para este cenário</summary>${sourceLinks(plan.refs)}</details>`:'';
  const scope=plan.options.length?'<p class="association-result-note">A ordem não é um ranking de eficácia. A seleção usa os pares e riscos cadastrados, sem substituir a revisão completa das interações ou definir uma prescrição.</p>':'';
  $('combo-result').innerHTML=banner+alerts+regimenPairs+actions+exclusions+refs+scope;
}

function clearSwitch() {
  $('switch-form').reset();
  setSwitchMode('antidepressant');
}
function useClinicalScenario(key) {
  const contextMap={depression:state.subtype==='psychotic'?'psychoticDepression':'unipolar',anxiety:'anxiety',sleep:'insomnia',bpsd:'bpsd',bipolar:{depressed:'bipolar1',depressed2:'bipolar2',mania:'mania',maintenance:'maintenance'}[state.subtype]};
  const form=$(key+'-form');
  if(key==='switch') {
    const mode=state.condition==='bpsd'||state.condition==='bipolar'?'antipsychotic':'antidepressant';
    setSwitchMode(mode);
    return;
  }
  form.reset();
  $('combo-base').value='';
  $('combo-current').replaceChildren();
  addRegimenDrug('combo');
  $('combo-other-medications').open=false;
  if(contextMap[state.condition]) form.elements.namedItem('context').value=contextMap[state.condition];
  refreshAssociationContext();
  form.elements.namedItem('cog').value=state.cognition||'';
  if(key!=='switch') {
    form.elements.namedItem('urgent').checked=state.safety.has('crisis');
    form.elements.namedItem('stage').value=state.subtype==='psychotic'||state.subtype==='mania'?'severe':'review';
    if(state.subtype==='resistant') $('combo-trials').value='2';
    for(const input of form.querySelectorAll('[name="vulnerability"],[name="residual"]')) {
      input.checked=(input.name==='vulnerability'?state.risks:state.targets).has(input.value);
    }
    form.querySelector('[name="vulnerability"][value="bipolar"]').checked=state.safety.has('bipolar');
    $('combo-patient-characteristics').open=state.risks.size>0||state.safety.has('bipolar');
    renderCombination();
  }
}

$('switch-form').addEventListener('submit',(event)=>{
  event.preventDefault();
  renderSwitch();
});
$('switch-form').addEventListener('input',()=>renderSwitch());
$('combo-form').addEventListener('input',(event)=>{
  if(event.target.id==='combo-context') refreshAssociationContext();
  renderCombination();
});
$('combo-form').addEventListener('submit',(event)=>{
  event.preventDefault();
  renderCombination();
  $('combo-result').focus({preventScroll:true});
  $('combo-result').scrollIntoView({behavior:'smooth',block:'start'});
});

document.addEventListener('click',(event)=>{
  const btn=event.target.closest('[data-add-drug],[data-remove-drug],[data-import-case],[data-switch-drug],[data-assoc-drug],[data-switch-mode],[data-switch-deprescribing]');
  if(!btn) return;
  if(btn.dataset.switchMode && btn.dataset.switchMode!==$('switch-mode').value) setSwitchMode(btn.dataset.switchMode);
  if(btn.hasAttribute('data-switch-deprescribing')) {
    openSwitchDeprescribing();
    return;
  }
  if(btn.dataset.addDrug) addRegimenDrug(btn.dataset.addDrug,'',true);
  if(btn.dataset.removeDrug) {
    const key=btn.dataset.removeDrug;
    const row=btn.closest('.regimen-row');
    const next=row.nextElementSibling?.querySelector('select')||row.previousElementSibling?.querySelector('select');
    row.remove();
    updateRegimen(key);
    (next??document.querySelector(`[data-add-drug="${key}"]`)).focus();
    if(key==='combo') renderCombination();
  }
  if(btn.dataset.importCase) useClinicalScenario(btn.dataset.importCase);
  if(btn.dataset.switchDrug) {
    const id=btn.dataset.switchDrug;
    setSwitchMode(switchGuideModeForDrug(id),id);
    $('drug-dialog').close();
    window.location.hash='trocas';
  }
  if(btn.dataset.assocDrug) {
    const id=btn.dataset.assocDrug;
    const context=preferredAssociationContext(id,typeof hasActiveScenario==='function'&&hasActiveScenario(state)?state:null);
    const form=$('combo-form');
    form.reset();
    $('combo-base').value='';
    $('combo-current').replaceChildren();
    addRegimenDrug('combo');
    $('combo-other-medications').open=false;
    if(context) form.elements.namedItem('context').value=context;
    refreshAssociationContext();
    if(associationBaseIds(context).includes(id)) form.elements.namedItem('base').value=id;
    if(typeof hasActiveScenario==='function'&&hasActiveScenario(state)) {
      form.elements.namedItem('cog').value=state.cognition||'';
      form.elements.namedItem('urgent').checked=state.safety.has('crisis');
      for(const input of form.querySelectorAll('[name="vulnerability"],[name="residual"]')) {
        input.checked=(input.name==='vulnerability'?state.risks:state.targets).has(input.value);
      }
      const bipolar=form.querySelector('[name="vulnerability"][value="bipolar"]');
      if(bipolar) bipolar.checked=state.safety.has('bipolar');
      $('combo-patient-characteristics').open=state.risks.size>0||state.safety.has('bipolar');
      $('combo-form').querySelector('[name="opioids"]').checked=state.risks.has('opioids');
    }
    $('combo-base').classList.add('is-preselected');
    renderCombination();
    $('drug-dialog').close();
    window.location.hash='associacoes';
    $('combo-base').focus();
  }
});
setSwitchMode('antidepressant');
addRegimenDrug('combo');
refreshAssociationContext();
renderCombination();
