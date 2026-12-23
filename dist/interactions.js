const interactionState = {
  query:'',
  selected:[],
  mode:'interactions',
};

const interactionEscape = (value) => String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function associationModeRoot() {
  return document.getElementById('associacoes');
}

function setAssociationMode(mode) {
  interactionState.mode=mode==='combinations'?'combinations':'interactions';
  const checker=document.getElementById('interaction-panel');
  const combos=document.getElementById('association-panel');
  if(checker) checker.hidden=interactionState.mode!=='interactions';
  if(combos) combos.hidden=interactionState.mode!=='combinations';
  document.querySelectorAll('[data-assoc-page-mode]').forEach(button=>{
    const active=button.dataset.assocPageMode===interactionState.mode;
    button.classList.toggle('is-active',active);
    button.setAttribute('aria-pressed',String(active));
  });
  const title=document.querySelector('#associacoes .page-title p');
  if(title) {
    title.textContent=interactionState.mode==='interactions'
      ? 'Selecione 2, 3 ou mais fármacos para ver riscos cumulativos e pares críticos, com resumo copiável para o prontuário.'
      : 'Compare possibilidades para ampliar a resposta ao tratamento atual.';
  }
}

function renderInteractionSuggestions() {
  const box=document.getElementById('interaction-suggestions');
  if(!box) return;
  const selected=new Set(interactionState.selected);
  const matches=searchInteractionMedications(interactionState.query).filter(item=>!selected.has(item.id)).slice(0,12);
  if(!interactionState.query.trim()) {
    box.innerHTML='<p class="hint">Digite o nome genérico, a classe ou o nome comercial. Inclui os 69 psicotrópicos do catálogo e co-medicações de alto risco em idosos.</p>';
    return;
  }
  box.innerHTML=matches.length?matches.map(item=>`<button type="button" class="interaction-suggestion" data-interaction-add="${interactionEscape(item.id)}"><strong>${interactionEscape(item.name)}</strong><span>${interactionEscape(item.group)}</span></button>`).join(''):'<p class="hint">Nenhum medicamento encontrado.</p>';
}

function renderInteractionChips() {
  const box=document.getElementById('interaction-chips');
  if(!box) return;
  const meds=selectedInteractionMeds(interactionState.selected);
  box.innerHTML=meds.length?meds.map(item=>`<span class="interaction-chip">${interactionEscape(item.name)}<button type="button" data-interaction-remove="${interactionEscape(item.id)}" aria-label="Remover ${interactionEscape(item.name)}">×</button></span>`).join(''):'<p class="hint">Nenhum fármaco selecionado. Adicione pelo menos dois para analisar.</p>';
}

function findingCardHTML(item) {
  return `<article class="interaction-finding is-${item.severity}">
    <p class="eyebrow">${interactionEscape(item.severityLabel)} · ${item.layer==='pk'?'Par farmacocinético':'Risco farmacodinâmico'}</p>
    <h3>${interactionEscape(item.title)}</h3>
    <p>${interactionEscape(item.detail)}</p>
    ${item.drugNames.length?`<p class="hint">Fármacos: ${interactionEscape(item.drugNames.join(', '))}</p>`:''}
    ${item.monitor?`<p><strong>Conduta:</strong> ${interactionEscape(item.monitor)}</p>`:''}
  </article>`;
}

function renderInteractionResults() {
  const box=document.getElementById('interaction-results');
  if(!box) return;
  const result=analyzeInteractions(interactionState.selected);
  const acbClass=result.acb.alert?'is-alert':result.acb.total>=1?'is-watch':'';
  const groups=['critical','moderate','cumulative'].map(severity=>{
    const items=result.grouped[severity];
    if(!items.length) return '';
    return `<section class="interaction-group"><h2>${interactionEscape(INTERACTION_SEVERITY[severity].label)}</h2>${items.map(findingCardHTML).join('')}</section>`;
  }).join('');
  const empty=!result.ready
    ? '<section class="panel empty">Selecione 2, 3 ou mais fármacos para calcular os riscos cumulativos e os pares críticos.</section>'
    : result.findings.length
      ? groups
      : '<section class="panel empty">Nenhuma regra cadastrada foi disparada para este conjunto. Isso não exclui outras interações da bula nem o contexto clínico.</section>';
  box.innerHTML=`
    <aside class="panel interaction-acb ${acbClass}" aria-live="polite">
      <p class="eyebrow">CARGA ANTICOLINÉRGICA</p>
      <p class="interaction-acb-value">${interactionEscape(String(result.acb.total))}</p>
      <p>${interactionEscape(result.acb.label||'Selecione fármacos para calcular o ACB combinado.')}</p>
      ${result.acb.alert?'<p><button type="button" class="button outline" data-open-deprescribing="anticholinergic">Ver guia de desprescrição</button></p>':''}
    </aside>
    ${empty}
    <div class="interaction-actions">
      <button type="button" class="button" data-interaction-copy ${result.ready?'':'disabled'}>Copiar resumo das interações</button>
      <button type="button" class="button outline" data-interaction-clear>Limpar</button>
      <p class="interaction-copy-status" id="interaction-copy-status" aria-live="polite"></p>
    </div>
    <p class="hint">${interactionEscape(INTERACTION_DISCLAIMER)}</p>`;
}

function renderInteractionChecker() {
  renderInteractionChips();
  renderInteractionSuggestions();
  renderInteractionResults();
}

function flashInteractionCopy(message) {
  const status=document.getElementById('interaction-copy-status');
  const button=document.querySelector('[data-interaction-copy]');
  if(status) status.textContent=message;
  if(button) button.textContent=message==='Resumo copiado!'?'Resumo copiado!':'Copiar resumo das interações';
  window.clearTimeout(flashInteractionCopy.timer);
  flashInteractionCopy.timer=window.setTimeout(()=>{
    if(status) status.textContent='';
    if(button) button.textContent='Copiar resumo das interações';
  },2200);
}

function openInteractionChecker(drugId='') {
  if(drugId && findInteractionMedication(drugId) && !interactionState.selected.includes(drugId)) {
    interactionState.selected=[...interactionState.selected,drugId];
  }
  setAssociationMode('interactions');
  renderInteractionChecker();
  if(document.getElementById('drug-dialog')?.open) document.getElementById('drug-dialog').close();
  location.hash='associacoes';
  document.getElementById('interaction-search')?.focus();
}

function initInteractions() {
  const root=associationModeRoot();
  if(!root) return;
  setAssociationMode('interactions');
  renderInteractionChecker();
  root.addEventListener('click',(event)=>{
    const mode=event.target.closest('[data-assoc-page-mode]');
    if(mode) {
      setAssociationMode(mode.dataset.assocPageMode);
      return;
    }
    const add=event.target.closest('[data-interaction-add]');
    if(add) {
      const id=add.dataset.interactionAdd;
      if(!interactionState.selected.includes(id)) interactionState.selected=[...interactionState.selected,id];
      interactionState.query='';
      const field=document.getElementById('interaction-search');
      if(field) field.value='';
      renderInteractionChecker();
      field?.focus();
      return;
    }
    const remove=event.target.closest('[data-interaction-remove]');
    if(remove) {
      interactionState.selected=interactionState.selected.filter(id=>id!==remove.dataset.interactionRemove);
      renderInteractionChecker();
      return;
    }
    if(event.target.closest('[data-interaction-clear]')) {
      interactionState.selected=[];
      interactionState.query='';
      const field=document.getElementById('interaction-search');
      if(field) field.value='';
      renderInteractionChecker();
      return;
    }
    if(event.target.closest('[data-interaction-copy]')) {
      copyText(interactionSummary(interactionState.selected)).then(()=>flashInteractionCopy('Resumo copiado!')).catch(()=>flashInteractionCopy('Não foi possível copiar o resumo.'));
    }
  });
  root.addEventListener('input',(event)=>{
    if(event.target.id!=='interaction-search') return;
    interactionState.query=event.target.value;
    renderInteractionSuggestions();
  });
  document.addEventListener('click',(event)=>{
    const launch=event.target.closest('[data-check-interactions]');
    if(!launch) return;
    openInteractionChecker(launch.dataset.checkInteractions);
  });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initInteractions);
else initInteractions();
