const $ = (id) => document.getElementById(id);
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const emptyScenario = () => emptyScenarioState();
let state = emptyScenario();
let compared = null;
let openDrugId = '';
let urlReady = false;
let priorTrialsOpen = false;
let priorTrialQuery = '';
let symptomsOpen = false;
let vulnerabilitiesOpen = false;
let safetyOpen = false;
let safetyAutoOpenedFor = '';

const escapeHTML = (value) => String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const link = (url,label) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)}</a>`;
const sourceLinks = (ids) => `<div class="sources">${[...new Set(ids)].map(id=>{const [label,url]=sources[id];return url?link(url,label):`<span>${escapeHTML(label)}</span>`;}).join('')}</div>`;
const meanBox = (p) => p.offers.reduce((total,offer)=>total+offer[1],0)/p.offers.length;
const dropdown = (options,placeholder,selected) => `<option value="">${placeholder}</option>${options.map(([id,label])=>`<option value="${id}" ${selected===id?'selected':''}>${label}</option>`).join('')}`;
const check = (name,id,active) => `<input type="checkbox" name="${name}" value="${id}" ${active.has(id)?'checked':''}>`;
const chips = (name,items,active) => Object.entries(items).map(([id,label])=>`<label class="chip">${check(name,id,active)}<span>${label}</span></label>`).join('');

function renderBehaviorChoices(){
  const visible=state.condition==='bpsd'&&isDementia(state.cognition);
  $('behavior-field').hidden=!visible;
  const choices=Object.fromEntries(Object.entries(bpsdClusters).filter(([key])=>key!==state.subtype));
  $('behaviors').innerHTML=visible?chips('behavior',choices,state.behaviors):'';
}
function renderCognitiveFields() {
  const review = $('cognitive-review');
  const criteria = $('amyloid-criteria');
  review.hidden = !showCognitiveTreatmentReview(state);
  review.innerHTML = review.hidden ? '' : `<label for="cognitive-treatment-status">Anticolinesterásico</label>
    <select name="cognitiveReview" id="cognitive-treatment-status">${dropdown(cognitiveReviewChoices,'Selecione, se aplicável',state.cognitiveReview)}</select>`;
  criteria.hidden = !showAntiAmyloidCriteria(state);
  criteria.open = false;
  $('amyloid-fields').innerHTML = criteria.hidden ? '' : Object.entries(antiAmyloidFields).map(([id,[label,choices]])=>
    `<div class="field"><label for="${id}">${label}</label><select name="${id}" id="${id}">${dropdown(choices,'Selecione',state.antiAmyloid[id])}</select></div>`
  ).join('');
}
function renderSafetyChecks() {
  const safetyKeys = ['crisis'];
  if (['depression','anxiety'].includes(state.condition)) safetyKeys.push('bipolar');
  if (state.condition==='bpsd' && isDementia(state.cognition)) safetyKeys.push('reviewed','persistent','severe','refractory','depressionConfirmed');
  if(state.condition==='sleep') {
    if(state.subtype.startsWith('hypersomnia')) {
      if(state.subtype!=='hypersomnia') safetyKeys.push('hypersomniaReviewed');
      if(state.subtype==='hypersomniaApnea') safetyKeys.push('papOptimized');
      if(state.subtype==='hypersomniaNarcolepsy') safetyKeys.push('refractory');
    } else safetyKeys.push('refractory','depressionConfirmed');
  }
  if(state.condition==='reference'&&state.subtype==='delirium') safetyKeys.push('deliriumReviewed','deliriumSevere');
  $('checks').innerHTML = safetyKeys.map(id=>`<label class="toggle-line">${check('safety',id,state.safety)}<span>${safety[id]}</span></label>`).join('');
}
function renderSubform() {
  const condition = conditions[state.condition];
  const cognitive = state.condition==='cognitive';
  const hideDetail = Boolean(condition) && cognitive && !cognitiveNeedsStage(state.cognition);
  const placeholder = cognitive ? 'Selecione o estágio' : 'Selecione a apresentação';
  const label = condition ? condition[1] : 'Apresentação';
  const options = condition ? condition[2] : [];
  $('subtype').hidden = hideDetail;
  $('subtype').innerHTML = hideDetail ? '' : `<label for="detail">${label}</label><select name="detail" id="detail" ${condition?'':'disabled'}>${dropdown(options,placeholder,state.subtype)}</select>`;
  renderCognitiveFields();
  renderSafetyChecks();
  renderBehaviorChoices();
}

function renderForm() {
  $('condition').innerHTML = dropdown(Object.entries(conditions).map(([id,v])=>[id,v[0]]),'Selecione o quadro',state.condition);
  $('cognition').innerHTML = dropdown(Object.entries(cognition),'Selecione o perfil',state.cognition);
  $('targets').innerHTML = chips('target',targets,state.targets);
  const riskOptions=Object.entries(risks);
  $('risks').innerHTML=chips('risk',Object.fromEntries(riskOptions.slice(0,9)),state.risks);
  $('risks-extra').innerHTML=chips('risk',Object.fromEntries(riskOptions.slice(9)),state.risks);
  $('prefer-sus').checked = state.sus;
  renderSubform();
  renderPriorTrials();
  renderCaseBlocks();
}

function setCaseBlockCount(id,count) {
  const badge=$(id);
  if(!badge) return;
  badge.hidden=count<1;
  badge.textContent=count<1?'':String(count);
}

function safetyNeedsConfirmation() {
  if(state.condition==='bpsd' && isDementia(state.cognition)) return true;
  if(state.condition==='sleep') return true;
  if(state.condition==='reference' && state.subtype==='delirium') return true;
  return false;
}

function safetyAutoOpenKey() {
  return `${state.condition}|${state.cognition}|${state.subtype}`;
}

function renderCaseBlocks() {
  const symptoms=$('case-symptoms');
  const vulnerabilities=$('case-vulnerabilities');
  const safety=$('case-safety');
  if(symptoms) symptoms.open=symptomsOpen;
  if(vulnerabilities) vulnerabilities.open=vulnerabilitiesOpen;
  const symptomCount=state.targets.size+(state.condition==='bpsd'&&isDementia(state.cognition)?state.behaviors.size:0);
  setCaseBlockCount('symptoms-count',symptomCount);
  setCaseBlockCount('vulnerabilities-count',state.risks.size);
  setCaseBlockCount('safety-count',state.safety.size+(state.sus?1:0));
  if(safety) {
    if(safetyNeedsConfirmation()) {
      const key=safetyAutoOpenKey();
      if(safetyAutoOpenedFor!==key) {
        safetyOpen=true;
        safetyAutoOpenedFor=key;
      }
    } else {
      safetyAutoOpenedFor='';
    }
    safety.open=safetyOpen;
  }
}

function priorTrialsState() {
  state.priorTrials = normalizePriorTrials(state.priorTrials);
  return state.priorTrials;
}

function renderPriorTrials() {
  const box=$('prior-trials');
  if(!box) return;
  const selected=priorTrialsState();
  box.open=priorTrialsOpen;
  const count=$('prior-trials-count');
  if(count) {
    count.hidden=selected.size<1;
    count.textContent=String(selected.size);
  }
  const search=$('prior-trial-search');
  if(search && search.value!==priorTrialQuery) search.value=priorTrialQuery;
  const quick=$('prior-trial-quick');
  if(quick) {
    quick.innerHTML=priorTrialQuickIds(state.condition).filter(id=>!selected.has(id)).map(id=>
      `<button type="button" class="chip prior-trial-add" data-prior-add="${id}"><span>${escapeHTML(drugs[id].name)}</span></button>`
    ).join('');
  }
  const results=$('prior-trial-results');
  if(results) {
    const matches=priorTrialQuery ? priorTrialSearch(priorTrialQuery,selected).slice(0,8) : [];
    results.hidden=!matches.length;
    results.innerHTML=matches.map(id=>
      `<button type="button" class="prior-trial-result" data-prior-add="${id}"><strong>${escapeHTML(drugs[id].name)}</strong><span>${escapeHTML(drugs[id].group)}</span></button>`
    ).join('');
  }
  const chosen=$('prior-trial-selected');
  if(chosen) {
    chosen.innerHTML=[...selected].sort((a,b)=>drugs[a].name.localeCompare(drugs[b].name,'pt-BR')).map(id=>
      `<span class="prior-trial-chip"><span class="prior-trial-name">${escapeHTML(drugs[id].name)}</span><button type="button" class="prior-trial-remove" data-prior-remove="${id}" aria-label="Remover ${escapeHTML(drugs[id].name)}"><svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true"><path d="M2.2 2.2l7.6 7.6M9.8 2.2L2.2 9.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg></button></span>`
    ).join('');
  }
}

function markScenarioEdited() {
  const hasSelection=hasActiveScenario(state);
  $('case-status').textContent=hasSelection?'Em edição':'Sem seleção';
  $('reset').textContent='Limpar cenário';
}

function addPriorTrial(id) {
  if(!drugs[id]) return;
  priorTrialsState().add(id);
  priorTrialQuery='';
  priorTrialsOpen=true;
  compared=null;
  markScenarioEdited();
  renderPriorTrials();
  renderResults();
  $('prior-trial-search')?.focus({preventScroll:true});
}

function removePriorTrial(id) {
  priorTrialsState().delete(id);
  priorTrialsOpen=true;
  compared=null;
  markScenarioEdited();
  renderPriorTrials();
  renderResults();
}

function accessCost(id) {
  const d=drugs[id], p=pricing[id];
  const estimate=p?retailPriceReference(p):null;
  const note=retailPriceNotes[id];
  const title=p?`${p.strength} · ${estimate.monthly?'1 unidade/dia · mês de 30 dias':p.costNote} · ${p.offers.length} ${p.offers.length===1?'cotação':'cotações'}`:note?.detail;
  return `${d.sus?`<span class="badge sus" title="${escapeHTML(d.sus[1])}">${d.sus[0]}</span>`:''}${p?`<span class="badge price" title="${escapeHTML(title)}">${money.format(estimate.amount)} / ${escapeHTML(estimate.unit)}*</span>`:note?`<span class="badge price" title="${escapeHTML(note.detail)}">${escapeHTML(note.label)}</span>`:''}`;
}

function firstClinicalSentence(text) {
  const value=String(text??'').trim();
  const match=value.match(/^(.+?[.!?])(?:\s|$)/);
  return match?match[1]:value;
}

function catalogCardBadges(id) {
  const badges=[];
  if(typeof dysphagiaFriendly==='function' && dysphagiaFriendly(id)) badges.push('<span class="badge subtle">Disfagia</span>');
  if(clinicalProfiles[id]) badges.push(`<span class="badge subtle">${escapeHTML(clinicalProfileKinds[clinicalProfiles[id].kind])}</span>`);
  return badges.join('');
}

function renderCatalogCard(id) {
  const d=drugs[id];
  const blurb=firstClinicalSentence(clinicalProfiles[id]?.strength||d.uses);
  return `<article data-drug-card="${id}" class="drug-row catalog-card">
    <div class="drug-head"><div><button type="button" class="drug-name" data-drug="${id}">${d.name}</button><span class="drug-class">${d.group}</span></div></div>
    <p class="catalog-blurb">${escapeHTML(blurb)}</p>
    <div class="drug-foot">${accessCost(id)}${catalogCardBadges(id)}</div>
  </article>`;
}

function renderCard(id,item) {
  if(!item) return renderCatalogCard(id);
  const d=drugs[id], active=compared?.includes(id);
  const compareBox=d.profile ? `<label class="compare-check"><input type="checkbox" data-compare="${id}" aria-label="Comparar ${d.name}" ${active?'checked':''}> Radar</label>` : '';
  const rationale=item.details?.length
    ? `<ul class="target-rationales">${item.details.map(({target,reason,pending})=>`<li><strong>${target}.</strong> ${reason}${pending.length?`<div class="target-criteria"><strong>A confirmar</strong><ul>${pending.map(label=>`<li>${label}</li>`).join('')}</ul></div>`:''}</li>`).join('')}</ul>`
    : `<p>${item.reason??d.uses}</p>`;
  const rescueBadge=item.badge?`<span class="badge rescue">${escapeHTML(item.badge)}</span>`:'';
  return `<article data-drug-card="${id}" class="drug-row ${active?'is-checked':''}${item.rescue?' is-rescue':''}">
    <div class="drug-head"><div><button type="button" class="drug-name" data-drug="${id}">${d.name}</button><span class="drug-class">${d.group}</span></div>${compareBox}</div>
    ${clinicalProfileCardLink(id)}
    ${rationale}
    ${renderClinicalDose(id,item)}
    <div class="drug-foot">${rescueBadge}${item.benefits.map(v=>`<span class="badge benefit">${v}</span>`).join('')}${accessCost(id)}${item.flags.filter(v=>v!==item.badge).map(v=>`<span class="badge warn">${v}</span>`).join('')}</div>
  </article>`;
}

function renderTherapeuticCombination(item) {
  const interactionAlerts=interactionFindings(item.ids).filter(alert=>alert.kind!=='danger');
  const components=item.ids.map(id=>`<button type="button" class="button outline" data-drug="${id}">${drugs[id].name}</button>`).join('');
  const brands=item.ids.map(id=>`<strong>${drugs[id].name}:</strong> ${commercialSummary(id)}`).join('<br>');
  return `<article class="combination-option">
    <span class="eyebrow">TRATAMENTO COMBINADO</span><h3>${item.name}</h3><p>${item.reason}</p>
    <dl><div><dt>Base da evidência</dt><dd>${item.evidence}</dd></div><div><dt>Pontos de atenção</dt><dd>${item.caution}</dd></div><div><dt>Nomes comerciais</dt><dd>${brands}</dd></div></dl>
    <div class="action-links">${components}</div>
    ${interactionAlerts.length?`<ul class="combination-alerts">${interactionAlerts.map(alert=>`<li>${alert.text}</li>`).join('')}</ul>`:''}
    ${sourceLinks(item.refs)}
  </article>`;
}

function renderAntiAmyloid({pending,exclusions}) {
  const ready = !exclusions.length && !pending.length;
  const status = exclusions.length ? 'Fora dos critérios de início' : ready
    ? 'Critérios iniciais preenchidos. Avalie em serviço especializado.'
    : 'Há critérios a confirmar antes de iniciar.';
  const options = antiAmyloidDrugs.map(id=>{
    const drug = drugs[id];
    const frequency = id==='donanemab' ? 'Infusão a cada 4 semanas' : 'Infusão a cada 2 semanas';
    const button = `<button class="button outline" type="button" data-drug="${id}">${drug.name} · ${commercialShort(id)}</button>`;
    return ready ? `<div class="amyloid-option">${button}<p class="hint">${frequency}</p></div>` : button;
  }).join('');
  return `<section class="panel summary amyloid-results" aria-labelledby="amyloid-title">
    <h2 id="amyloid-title" class="summary-title">Terapia antiamiloide</h2>
    <p class="section-note">Para CCL ou demência leve atribuídos ao Alzheimer com amiloide confirmado.</p>
    <div class="amyloid-status ${exclusions.length ? 'excluded' : ready ? 'ready' : ''}" role="status">
      <strong>${status}</strong>
      ${exclusions.length ? `<ul class="summary-list">${exclusions.map(reason=>`<li>${reason}</li>`).join('')}</ul>` : ''}
      ${!exclusions.length&&pending.length ? `<details><summary>O que falta confirmar</summary><ul class="summary-list">${pending.map(reason=>`<li>${reason}</li>`).join('')}</ul></details>` : ''}
    </div>
    ${!ready ? '<p class="section-note">As fichas descrevem efeitos adversos, vigilância por RM e critérios de pausa e encerramento.</p>' : ''}
    <div class="action-links">${!ready ? '<button class="button" type="button" id="review-amyloid-criteria">Revisar critérios</button>' : ''}${options}</div>
  </section>`;
}

const exampleScenarios = {
  depression:{condition:'depression',cognition:'preserved',subtype:'episode',targets:['insomnia','appetite']},
  bpsd:{condition:'bpsd',cognition:'alzheimer',subtype:'agitation'},
};
function scenarioIsComplete() {
  if (!state.condition || !state.cognition) return false;
  if (state.condition==='cognitive') return !cognitiveNeedsStage(state.cognition) || Boolean(state.subtype);
  return Boolean(state.subtype);
}

function renderEmptyGuide(plan) {
  return `<section class="panel empty-guide" aria-labelledby="empty-guide-title">
    <p class="eyebrow">PRIMEIRO USO</p>
    <h2 id="empty-guide-title">Como chegar às opções em três passos</h2>
    <p class="section-note">${escapeHTML(plan.text)}</p>
    <ol class="guide-steps">
      <li><span><strong>Quadro e cognição.</strong> Escolha o quadro principal, o perfil cognitivo e a apresentação clínica.</span></li>
      <li><span><strong>Sintomas e riscos.</strong> Marque prioridades, vulnerabilidades e o contexto de segurança da pessoa idosa.</span></li>
      <li><span><strong>Compare as opções.</strong> Leia o racional, os efeitos e abra a ficha de cada medicamento.</span></li>
    </ol>
    <div class="example-row">
      <p>Ou veja a ferramenta em ação:</p>
      <button type="button" class="button outline" data-example="depression">Ver exemplo: depressão com insônia</button>
      <button type="button" class="button outline" data-example="bpsd">Ver exemplo: agitação no Alzheimer</button>
    </div>
  </section>`;
}

function resultsAreVisible() {
  const box=$('results')?.getBoundingClientRect();
  if(!box) return false;
  return box.top < window.innerHeight-72 && box.bottom > 96;
}

function updateJumpResults(hasResults) {
  const jump=$('jump-results');
  if(!jump) return;
  const mobile=window.matchMedia('(max-width: 710px)').matches;
  jump.hidden=!(mobile && hasResults && !resultsAreVisible());
}

function loadExampleScenario(kind) {
  const example=exampleScenarios[kind];
  if(!example) return;
  state={...emptyScenario(),condition:example.condition,cognition:example.cognition,subtype:example.subtype,targets:new Set(example.targets??[])};
  compared=null;
  $('case-status').textContent='Cenário carregado';
  $('reset').textContent='Limpar cenário';
  renderForm();
  renderResults();
  updateJumpResults(true);
}

function currentTab() {
  const id=window.location.hash.slice(1);
  return SCENARIO_TABS.includes(id)?id:'cenario';
}

function syncScenarioUrl() {
  if(!urlReady) return;
  const tab=currentTab();
  const drug=drugDialog.open && tab==='medicamentos' ? openDrugId : '';
  const next=scenarioShareUrl({origin:'',pathname:location.pathname,state,drug,tab:location.hash?tab:''});
  const current=`${location.pathname}${location.search}${location.hash}`;
  if(next!==current) history.replaceState(null,'',next||location.pathname);
}

function applyScenarioFromUrl() {
  const parsed=parseScenarioSearch(location.search);
  if(!hasActiveScenario(parsed.state) && !parsed.drug) return parsed;
  state=parsed.state;
  compared=null;
  const hasSelection=hasActiveScenario(state);
  $('case-status').textContent=hasSelection?'Cenário carregado':'Sem seleção';
  return parsed;
}

async function copyText(value) {
  if(navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const field=document.createElement('textarea');
  field.value=value;
  field.setAttribute('readonly','');
  field.style.position='fixed';
  field.style.left='-9999px';
  document.body.append(field);
  field.select();
  document.execCommand('copy');
  field.remove();
}

function flashResultsBar(message) {
  const status=$('results-bar-status');
  const link=$('copy-scenario-link');
  const summary=$('copy-scenario-summary');
  if(status) status.textContent=message.startsWith('Não foi')?message:'';
  if(link) link.textContent=message==='Link copiado!'?'Link copiado!':'Copiar link';
  if(summary) summary.textContent=message==='Resumo copiado!'?'Resumo copiado!':'Copiar resumo';
  window.clearTimeout(flashResultsBar.timer);
  flashResultsBar.timer=window.setTimeout(()=>{
    if(status) status.textContent='';
    if(link) link.textContent='Copiar link';
    if(summary) summary.textContent='Copiar resumo';
  },2200);
}

function syncScenarioCopyActions() {
  const box=$('scenario-copy-actions');
  if(box) box.hidden=!hasActiveScenario(state);
}

function withResultsChrome(html) {
  syncScenarioCopyActions();
  return html;
}

function renderResults() {
  if(state.condition==='reference'&&!state.safety.has('crisis')) {
    compared=null;
    $('results').innerHTML=withResultsChrome(renderClinicalReferenceResults(state));
    updateJumpResults(true);
    syncScenarioUrl();
    return;
  }
  const plan=clinicalPlan(state);
  if(plan.title==='Preencha o cenário') {
    compared=null;
    $('results').innerHTML=withResultsChrome(renderEmptyGuide(plan));
    updateJumpResults(false);
    syncScenarioUrl();
    return;
  }
  const combinations=plan.combinations??[];
  const rescue=plan.rescue??[];
  const graphIds=[...plan.options,...rescue].map(({id})=>id).filter(id=>drugs[id].profile);
  const current=compared===null ? graphIds.slice(0,3) : compared.filter(id=>graphIds.includes(id));
  compared=graphIds.length?current:null;
  const totalOptions=plan.options.length+combinations.length;
  const optionsHeading=combinations.length?'Estratégias farmacológicas combinadas':state.condition==='bpsd'?'Opções farmacológicas':plan.kind==='danger'?'Opções para revisão especializada':'Opções para discutir';
  const options=totalOptions ? `<section class="panel options"><div class="options-head"><div><h2>${optionsHeading}</h2>${combinations.length?'<p class="section-note">Cada cartão representa a associação completa; abra os componentes para revisar doses, apresentações e monitorização.</p>':''}</div><span class="count">${totalOptions} ${totalOptions===1?'opção':'opções'}</span></div>
    ${combinations.length?`<div class="combination-stack">${combinations.map(renderTherapeuticCombination).join('')}</div>`:''}
    ${plan.options.length?`<div class="drug-stack">${plan.options.map(item=>renderCard(item.id,item)).join('')}</div>`:''}
    ${plan.options.some(({id})=>pricing[id])?'<p class="hint">* Estimativa mensal para 1 unidade/dia nos tratamentos orais. Quando indicado, o preço é por ampola, frasco ou dispositivo. Consulte a apresentação na ficha e as cotações em Evidências.</p>':''}</section>` : '';
  const rescueBlock=rescue.length ? `<section class="panel options rescue-options"><div class="options-head"><div><h2>Alternativas após uso prévio</h2><p class="section-note">Opções de 2ª ou 3ª linha liberadas porque fármacos padrão já foram usados. As exclusões de segurança continuam valendo.</p></div><span class="count">${rescue.length} ${rescue.length===1?'opção':'opções'}</span></div><div class="drug-stack">${rescue.map(item=>renderCard(item.id,item)).join('')}</div></section>` : '';
  const hint=plan.augmentationHint ? `<section class="panel prior-hint"><p>${escapeHTML(plan.augmentationHint.text)}</p><div class="action-links"><a class="button outline" href="${escapeHTML(plan.augmentationHint.href)}" data-import-case="combo">Ver Associações</a></div></section>` : '';
  const notes=plan.notes.length ? `<ul class="summary-list">${plan.notes.map(n=>`<li>${n}</li>`).join('')}</ul>` : '';
  const priorExcluded=plan.priorNote ? `<p class="prior-excluded">${escapeHTML(plan.priorNote)}. As fichas continuam disponíveis na busca.</p>` : '';
  const exclusions=plan.excluded.length ? `<details class="exclusions" open><summary>Opções retiradas pelos riscos marcados</summary><ul class="summary-list">${plan.excluded.map(([id,n])=>`<li><strong>${drugs[id].name}</strong> · ${n}</li>`).join('')}</ul></details>` : '';
  const summary=notes || plan.refs.length || exclusions || priorExcluded ? `<section class="panel summary"><h2 class="summary-title">Pontos para a consulta</h2>${priorExcluded}${notes}${exclusions}${sourceLinks(plan.refs)}</section>` : '';
  const showBpsdExample=state.condition==='bpsd'&&!isDementia(state.cognition)&&plan.kind!=='danger';
  const actions=showBpsdExample ?
    '<div class="action-links case-actions"><button class="button outline" type="button" id="bpsd-example">Ver exemplo de agitação no Alzheimer</button></div>' :
    state.condition!=='cognitive' && state.condition && state.cognition && state.subtype ?
      '<div class="action-links case-actions"><a class="button outline" href="#trocas" data-import-case="switch">Planejar troca</a><a class="button outline" href="#associacoes" data-import-case="combo">Avaliar associação</a></div>' : '';
  const optionsLayout=graphIds.length ? `<div class="result-grid">${options}${renderRadar(current,plan)}</div>` : options;
  const antiAmyloid = plan.antiAmyloid ? renderAntiAmyloid(plan.antiAmyloid) : '';
  $('results').innerHTML=withResultsChrome(`<section class="context ${plan.kind} is-compact" aria-label="Contexto da decisão"><div><strong>${plan.title}</strong><p>${plan.text}</p>${actions}</div></section>${antiAmyloid}${optionsLayout}${rescueBlock}${hint}${summary}`);
  updateJumpResults(scenarioIsComplete());
  syncScenarioUrl();
}

$('case-form').addEventListener('change',(event)=>{
  const form=new FormData($('case-form'));
  const changed=event.target.name;
  const condition=form.get('condition');
  const cog=form.get('cognition');
  const changedPath=['condition','cognition'].includes(changed);
  const safetyAnswers=form.getAll('safety').filter(id=>{
    if(id==='crisis') return true;
    if(changedPath) return false;
    if(changed==='detail'&&(['severe','deliriumReviewed','deliriumSevere'].includes(id)||condition==='sleep')) return false;
    return true;
  });
  let subtype = form.get('detail')??'';
  if (condition==='cognitive') {
    if (changedPath || !cognitiveNeedsStage(cog)) subtype = '';
  } else if (changed==='condition') {
    subtype = conditions[condition]?.[2][0][0]??'';
  }
  const priorTrials=normalizePriorTrials(state.priorTrials);
  state={...emptyScenario(),condition,cognition:cog,subtype,
    targets:new Set(form.getAll('target')),behaviors:new Set(changedPath?[]:form.getAll('behavior').filter(id=>id!==subtype)),risks:new Set(form.getAll('risk')),safety:new Set(safetyAnswers),sus:form.has('sus'),priorTrials};
  if (!changedPath && showCognitiveTreatmentReview(state)) state.cognitiveReview = form.get('cognitiveReview')??'';
  if (!changedPath && changed!=='detail' && showAntiAmyloidCriteria(state)) {
    state.antiAmyloid = Object.fromEntries(Object.keys(antiAmyloidFields).map(id=>[id,form.get(id)??'']));
  }
  if (changedPath) renderSubform();
  if (changed==='detail') {
    renderSafetyChecks();
    const severe=$('checks').querySelector('[value="severe"]');
    if(severe) severe.checked=false;
    renderBehaviorChoices();
    renderCognitiveFields();
  }
  markScenarioEdited();
  compared=null;
  renderPriorTrials();
  renderCaseBlocks();
  renderResults();
});

$('reset').addEventListener('click',()=>{
  state=emptyScenario();
  priorTrialsOpen=false;
  priorTrialQuery='';
  symptomsOpen=false;
  vulnerabilitiesOpen=false;
  safetyOpen=false;
  safetyAutoOpenedFor='';
  $('case-status').textContent='Sem seleção';
  $('reset').textContent='Limpar cenário';
  compared=null;
  renderForm();
  renderResults();
  $('condition').focus();
});

$('case-symptoms')?.addEventListener('toggle',()=>{
  symptomsOpen=Boolean($('case-symptoms')?.open);
});
$('case-vulnerabilities')?.addEventListener('toggle',()=>{
  vulnerabilitiesOpen=Boolean($('case-vulnerabilities')?.open);
});
$('case-safety')?.addEventListener('toggle',()=>{
  safetyOpen=Boolean($('case-safety')?.open);
});
$('prior-trials')?.addEventListener('toggle',()=>{
  priorTrialsOpen=Boolean($('prior-trials')?.open);
});
$('prior-trial-search')?.addEventListener('input',(event)=>{
  priorTrialQuery=event.target.value;
  priorTrialsOpen=true;
  renderPriorTrials();
});
$('prior-trials')?.addEventListener('click',(event)=>{
  const add=event.target.closest('[data-prior-add]');
  if(add) {
    addPriorTrial(add.dataset.priorAdd);
    return;
  }
  const remove=event.target.closest('[data-prior-remove]');
  if(remove) removePriorTrial(remove.dataset.priorRemove);
});

$('jump-results')?.addEventListener('click',()=>{
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $('results').scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  updateJumpResults(scenarioIsComplete());
});
window.addEventListener('scroll',()=>updateJumpResults(scenarioIsComplete()),{passive:true});
window.addEventListener('resize',()=>updateJumpResults(scenarioIsComplete()));

document.addEventListener('click',(event)=>{
  if(event.target.id==='copy-scenario-link') {
    const tab=currentTab();
    copyText(scenarioShareUrl({origin:location.origin,pathname:location.pathname,state,tab})).then(()=>flashResultsBar('Link copiado!')).catch(()=>flashResultsBar('Não foi possível copiar o link.'));
    return;
  }
  if(event.target.id==='copy-scenario-summary') {
    copyText(buildClinicalSummary(state)).then(()=>flashResultsBar('Resumo copiado!')).catch(()=>flashResultsBar('Não foi possível copiar o resumo.'));
  }
});

$('results').addEventListener('click',(event)=>{
  if(event.target.id==='review-amyloid-criteria') {
    const criteria = $('amyloid-criteria');
    criteria.open = true;
    (Array.from(criteria.querySelectorAll('select')).find(select=>!select.value)??criteria.querySelector('summary')).focus();
    return;
  }
  const example=event.target.closest('[data-example]');
  if(example) {
    loadExampleScenario(example.dataset.example);
    return;
  }
  if(event.target.id!=='bpsd-example') return;
  loadExampleScenario('bpsd');
  $('results').querySelector('.drug-name')?.focus({preventScroll:true});
});

$('results').addEventListener('change',(event)=>{
  const input=event.target;
  const id=input.dataset.compare;
  if(!id) return;
  compared=compared.includes(id)?compared.filter(key=>key!==id):[...compared,id];
  renderResults();
  $('results').querySelector(`[data-compare="${id}"]`)?.focus({preventScroll:true});
});

function renderCatalog() {
  const normalize = (v)=>v.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
  const query=normalize($('drug-search').value);
  const badgeMode=$('drug-sus').checked;
  const category=$('drug-category').value;
  const application=$('drug-application').value;
  const dysphagiaOnly=$('drug-dysphagia')?.checked;
  const matches=Object.keys(drugs).filter(id=>{
    const d=drugs[id];
    return (!badgeMode||d.sus) && (!category||d.category===category) && (!application||clinicalProfileApplications(id).includes(application)) && (!dysphagiaOnly||dysphagiaFriendly(id)) && normalize(d.name+' '+d.group+' '+commercialSearchTerms(id)).includes(query);
  }).sort((a,b)=>drugs[a].name.localeCompare(drugs[b].name,'pt-BR'));
  $('catalog-count').textContent=matches.length+' '+(matches.length===1?'medicamento':'medicamentos');
  $('catalog').innerHTML=matches.map(id=>renderCatalogCard(id)).join('') || '<p class="panel empty">Nenhum medicamento encontrado.</p>';
}
$('drug-search').addEventListener('input',renderCatalog);
$('drug-sus').addEventListener('change',renderCatalog);
$('drug-dysphagia')?.addEventListener('change',renderCatalog);
$('drug-category').innerHTML=dropdown(Object.entries(categories),'Todas as classes','');
$('drug-category').addEventListener('change',renderCatalog);

const drugDialog = $('drug-dialog');
const drugDialogContent = $('dialog-content');
let drugDialogScenario = null;
let backdropPressed = false;

function isBackdropEvent(event) {
  if (event.target !== drugDialog) return false;
  const {left, top, right, bottom} = drugDialog.getBoundingClientRect();
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom;
}

drugDialog.addEventListener('pointerdown', (event) => {
  backdropPressed = event.isPrimary && event.button === 0 && isBackdropEvent(event);
});
drugDialog.addEventListener('pointercancel', () => { backdropPressed = false; });
drugDialog.addEventListener('close', () => {
  backdropPressed = false;
  openDrugId='';
  syncScenarioUrl();
});
drugDialog.addEventListener('click', (event) => {
  if (backdropPressed && isBackdropEvent(event)) drugDialog.close();
  backdropPressed = false;
});

function activeDrugScenario(explicit=null) {
  if(explicit) return explicit;
  return hasActiveScenario(state)?state:null;
}

function openDrug(id,{tab='profile',scenario=null}={}) {
  if(!drugs[id]) return;
  const context=activeDrugScenario(scenario);
  drugDialogScenario=context;
  openDrugId=id;
  const d=drugs[id], p=pricing[id];
  const className={ISRS:'Inibidor seletivo da recaptação de serotonina (ISRS)',IRSN:'Inibidor da recaptação de serotonina e noradrenalina (IRSN)'}[d.group]??d.group;
  const estimate=p?retailPriceReference(p):null;
  const priceTitle=estimate?.monthly?'Custo mensal estimado':'Preço de referência do medicamento';
  const note=retailPriceNotes[id];
  const price=p?`<section class="dialog-cost" aria-label="${priceTitle}"><p class="price-total"><strong>${priceTitle}: ${money.format(estimate.amount)} / ${escapeHTML(estimate.unit)}*</strong></p>
    <p>${escapeHTML(p.strength)} · ${estimate.monthly?'1 unidade/dia':escapeHTML(p.costNote)} · consulta em ${escapeHTML(p.observedAt??'16/11/2026')}.</p></section>` : `<section class="dialog-cost"><strong>${escapeHTML(note?.label??'Custo mensal')}</strong><p>${escapeHTML(note?.detail??'Cotação indisponível para a apresentação em discussão.')}</p></section>`;
  const restrictions=modeledExclusions(id);
  const riskList = restrictions.length ? `<ul class="monitor-list">${restrictions.map(item=>
    `<li><strong>${item.risk?risks[item.risk]:'Perfil cognitivo'}</strong> · ${item.reason}</li>`).join('')}</ul>` : '';
  const restrictionBlock = `<h3>Contraindicações e situações para evitar</h3>${d.restrictions ? `<p>${d.restrictions}</p>` : ''}${riskList || (!d.restrictions ? '<p>Confira a bula da apresentação e alergias, interações e restrições individuais antes de prescrever.</p>' : '')}`;
  const treatmentGuide = d.treatmentGuide ? `<section class="treatment-guide"><h3>Início, seguimento e interrupção</h3><dl>${d.treatmentGuide.map(([label,body])=>
    `<div><dt>${label}</dt><dd>${body}</dd></div>`).join('')}</dl></section>` : '';
  const radar = d.profile&&!clinicalProfiles[id] ? renderIndividualRadar(id) : '';
  const access = d.access ?? d.sus?.[1] ?? 'Acesso não identificado na RENAME e na REMUME de São Paulo consultadas. Verifique a lista local.';
  const accessTitle = d.access ? 'Acesso no Brasil' : 'Acesso no SUS';
  $('dialog-title').textContent = d.name;
  $('dialog-drug-class').textContent = className;
  const originalContent=`<h3>Nomes comerciais no Brasil</h3><p>${commercialSummary(id)}</p>
    <h3>Apresentações no Brasil</h3><p>${presentationSummary(id)}</p>${presentationNotes[id]&&drugPresentations(id).length?`<p class="hint">${presentationNotes[id]}</p>`:''}
    <h3>${accessTitle}</h3><p>${access}</p>
    ${price}`;
  const resumoLead=`<h3>Usos em discussão</h3><p>${d.uses}</p>${d.extra?`<h3>Efeitos que podem pesar na escolha</h3><p>${d.extra}</p>`:''}`;
  const monitoramentoLead=`<h3>Monitorização clínica e laboratorial</h3><ul class="monitor-list">${monitoringPlan(id).map(([label,text])=>`<li><strong>${label}.</strong> ${text}</li>`).join('')}</ul>${treatmentGuide}`;
  const segurancaLead=`${restrictionBlock}<h3>Eventos adversos</h3><p>${d.adverse}</p>`;
  drugDialogContent.innerHTML=`${patientContextBannerHTML(id,context)}${drugFichaHTML(id,{original:originalContent,scenario:context,resumoLead,monitoramentoLead,segurancaLead,radar:!clinicalProfiles[id]?radar:''})}`;
  activateClinicalProfileTab(tab);
  if(!drugDialog.open) drugDialog.showModal();
  drugDialogContent.scrollTop = 0;
  syncScenarioUrl();
}
document.addEventListener('click',(event)=>{
  if(event.target.closest('[data-return-cenario]')) {
    drugDialog.close();
    location.hash='cenario';
    return;
  }
  if(event.target.closest('[data-clear-context]')) {
    state=emptyScenario();
    priorTrialsOpen=false;
    priorTrialQuery='';
    symptomsOpen=false;
    vulnerabilitiesOpen=false;
    safetyOpen=false;
    safetyAutoOpenedFor='';
    compared=null;
    $('case-status').textContent='Sem seleção';
    $('reset').textContent='Limpar cenário';
    renderForm();
    renderResults();
    if(openDrugId) openDrug(openDrugId,{scenario:null});
    return;
  }
  const button=event.target.closest('[data-drug]');
  if(button){
    openDrug(button.dataset.drug,{tab:button.dataset.drugTab||'profile',scenario:button.closest('#results')||hasActiveScenario(state)?state:null});
    return;
  }
  const card=event.target.closest('[data-drug-card]');
  if(card&&!event.target.closest('label,input,a,button')&&document.getSelection()?.isCollapsed!==false) openDrug(card.dataset.drugCard,{scenario:card.closest('#results')||hasActiveScenario(state)?state:null});
});

function drugEvidenceRefs(id) {
  const d=drugs[id];
  const formulationRefs={doxepinLow:['brSleep','doseDoxepin'],lemborexant:['doseDayvigo','bula'],donanemab:['donanemabBrazil'],lecanemab:['lecanemabAnvisa'],memantine:['doseMemantine','cmed','bula'],modafinil:['modafinilBr'],lisdexamfetamine:['lisdexamfetamineBr']}[id]??['cmed','bula'];
  const nameRefs=d.category==='antiAmyloid'?[]:['lmr'];
  const contextRefs=d.treatmentGuide?[]:[...monitoringRefs(id),'rename','remume'];
  return [...new Set([...d.sources,...nameRefs,...formulationRefs,...contextRefs,...modeledExclusions(id).flatMap(item=>item.refs)])];
}

function renderEvidence() {
  const cards=[
    ['Perfis clínicos e faixas de referência','Trinta fichas ampliadas integram aplicações clínicas, vantagens, riscos, faixas de dose ou perfis de monitorização, seguimento e fontes do Stahl (8ª edição, 2024). As faixas representam adultos ou estudos específicos; não são doses iniciais geriátricas. O lítio usa litemia de manutenção por idade, em mmol/L. O radar mantém seu perfil qualitativo, independente da dose. Outras aplicações clínicas ficam disponíveis no cenário e respeitam as exclusões de segurança cadastradas.', []],
    ['Nomes comerciais, apresentações e doses','O primeiro nome é o originador quando ele permanece disponível no Brasil; quando isso não pôde ser confirmado, a ferramenta identifica o produto de referência atual da Anvisa. O catálogo usa a LMR de 10/07/2026, apresentações representativas da lista PMC/CMED de novembro de 2026 e registros específicos. Confira estoque local e a bula do produto.', ['lmr','cmed','bula','maudsley']],
    ['Como a ordem muda','Primeiro vêm as opções com papel clínico mais direto no quadro ou fase. Dentro do mesmo grupo, os sintomas associados e as vulnerabilidades selecionadas alteram a ordem. O SUS atua apenas no desempate quando há via de acesso aplicável.', ['dep','anxiety','bipolar','beers']],
    ['Depressão psicótica','A ferramenta mostra associações completas desde a primeira apresentação: antidepressivo + antipsicótico, com destaque para sertralina + olanzapina pela evidência direta em idosos. A escolha e a titulação continuam dependentes de gravidade, risco, fragilidade e monitorização.', ['niceDep','stopPd','stopPd2','maudsley']],
    ['Como as associações são sugeridas','A aba Associações parte do medicamento em uso, da indicação, da resposta e do perfil do paciente. Os pares cadastrados abrangem potencialização na depressão, depressão psicótica e fases do transtorno bipolar. A ferramenta diferencia evidência direta em idosos de recomendações para adultos, afasta opções pelos riscos e interações cadastrados e explicita os cenários sem associação modelada. Sintomas residuais orientam a discussão, sem constituir um ranking validado de eficácia.', ['optimum','niceDep','stopPd','bipolar','mir','beers']],
    ['Como interpretar o radar','Os quatro níveis vão de pouco característico a mais pronunciado. As categorias são heurísticas editoriais baseadas em perfis farmacológicos e eventos adversos. A intensidade varia com dose, exposição e paciente. Os níveis não foram validados como estimativa de eficácia, risco absoluto ou diferença direta entre fármacos.', ['canmat','beers','mirt','pain']],
    ['Demência e sintomas comportamentais','O limiar de tratamento farmacológico depende do alvo, da gravidade, dos gatilhos e do subtipo. Para a demência frontotemporal, parte das opções se apoia em consenso e estudos pequenos. Em Lewy e Parkinson, a sensibilidade a antipsicóticos muda a avaliação.', ['nice','bpsd','ftd','pd']],
    ['Memantina e tratamento sintomático do Alzheimer','O PCDT brasileiro de 2025 orienta a escolha pelo estágio, o acompanhamento e os critérios de interrupção. NICE e CCCDTD5 complementam a decisão sobre associações e retirada programada.', ['pcdtAlz','doseMemantine','emaMemantine','nice','pd','deprescribeCognition']],
    ['Antiamiloides no Brasil','A Anvisa registrou Kisunla e Leqembi para Alzheimer sintomático inicial com amiloide confirmado e zero ou uma cópia de APOE ε4. A ABN detalha seleção clínica, aconselhamento e estrutura de acompanhamento.', ['donanemabAnvisa','donanemabBrazil','lecanemabAnvisa','antiAmyloidAbn']],
    ['Antiamiloides · Benefício, segurança e interrupção','Os ensaios estimam a desaceleração média do declínio. EMA, FDA e recomendações de uso apropriado detalham vigilância por RM, manejo de ARIA e motivos de interrupção. Confira a bula brasileira vigente para a conduta local.', ['clarityAd','trailblazerAlz2','lecanemabEma','donanemabEma','lecanemabFdaMri','donanemabFda','lecanemabAur','donanemabAur']],
    ['Sono','As opções mudam entre insônia de início ou manutenção, subtipos de TCSREM, ritmo circadiano, pernas inquietas e apneia.', ['insomnia','remGuide','rls','circadian','pap','brSleep']],
    ['Hipersonia e promotores de vigília','A ferramenta separa investigação, hipersonia idiopática, narcolepsia e sonolência residual da apneia tratada. Modafinila tem recomendação forte da AASM para hipersonia idiopática e narcolepsia em adultos; a indicação brasileira difere entre esses quadros. Lisdexanfetamina aparece somente na discussão especializada de narcolepsia refratária, em uso off-label e com evidência de série pequena, sem idosos.', ['hypersomniaAasm','modafinilBr','lisdexamfetamineBr','lisdexamfetamineNarcolepsy']],
    ['Como as vulnerabilidades afetam as opções','As exclusões incluem contraindicações e situações de forte evitação clínica. Situações de precaução, ajuste ou monitorização permanecem destacadas quando a opção ainda é discutível.', ['bula','beers','siadh','nice']],
    ['Referências clínicas anexadas','O Maudsley orienta transições, interações e vigilância. O Hazzard ajuda a contextualizar depressão, ansiedade e BPSD na geriatria. O DSM-5 orienta a distinção diagnóstica, incluindo hipomania e mania.', ['maudsley','hazzard','dsm']],
    ['Escalas clínicas e carga anticolinérgica','A aba Escalas reúne a calculadora ACB (Boustani/Campbell; Aging Brain Care 2012), a GDS-15 (Yesavage; Almeida & Almeida), o PHQ-9 (Kroenke; Santos), o CAM (Inouye; Fabbri) e o NPI-Q (Kaufer; Camozzato). Os escores apoiam o raciocínio e não substituem o diagnóstico clínico.', []],
    ['Verificador de interações e desprescrição gradual','A aba Interações reúne o verificador de 2–3+ fármacos, com riscos farmacodinâmicos cumulativos, pares farmacocinéticos críticos e o escore ACB da Entrega 2. A aba Desprescrição reúne guias de redução gradual em idosos baseados em deprescribing.org, Beers, STOPP/START e Maudsley. Os cronogramas são ilustrativos e o ajuste permanece individualizado.', ['beers','deprescribeZ','deprescribeAP','maudsley']],
    ['Trocas, suspensão e combinações','A aba Trocas exibe em português as orientações do Psychiatrienet para trocas de antidepressivos e antipsicóticos orais, suspensão de antidepressivos e combinações de estabilizadores do humor. O roteiro de combinação considera qual medicamento já está em uso e qual será adicionado. Para desvenlafaxina, a estratégia da venlafaxina serve de base com adaptações à bula brasileira.', ['psyNetAd','psyNetAP','psyNetMood','psyNetAdGeneral','psyNetAPGeneral','psyNetMoodGeneral','doseDesvenlafaxine']],
    ['Acesso no SUS','As marcas identificam presença na RENAME 2024, na REMUME SP 2026 ou em ambas. Nas opções de associação, o acesso se refere ao novo medicamento proposto. A ferramenta distingue componente básico, CEAF conforme indicação, oferta municipal de São Paulo e ausência de acesso identificado nas listas consultadas. Bupropiona tem via específica para tabagismo. Inclusão na lista não garante dispensação para outra indicação ou estoque local.', ['rename','remume','pcdtBipolarSus','pcdtTabagismo']],
    ['Preços de varejo','O custo mensal dos tratamentos orais estima 1 unidade por dia durante 30 dias, na apresentação indicada; é uma referência financeira, não uma posologia. Usa a média simples das ofertas consultadas, proporcional à quantidade da embalagem; com uma única oferta, usa essa cotação. Nos tratamentos supervisionados, o preço é por ampola, frasco ou dispositivo e não inclui administração, exames ou acompanhamento; o custo mensal depende do esquema. Preços e estoque variam conforme marca, CEP, forma de pagamento e descontos. O desembolso em caixas inteiras pode diferir. As datas indicam quando as fontes foram consultadas; não garantem preço no fechamento. As cotações estão abaixo. A CMED publica tetos de preço, que têm outra finalidade.', ['cmed']],
  ];
  const drugSources=Object.entries(drugs).sort((a,b)=>a[1].name.localeCompare(b[1].name,'pt-BR')).map(([id,d])=>{
    const p=pricing[id],note=retailPriceNotes[id];
    const quotes=p?`<p>Cotações de ${escapeHTML(p.strength)} · embalagem com ${p.qty} unidades · ${p.offers.length===1?'cotação única':'média simples de '+p.offers.length+' ofertas'} · consulta em ${escapeHTML(p.observedAt??'16/11/2026')}.</p>${p.note?`<p>${escapeHTML(p.note)}</p>`:''}<div class="sources">${p.offers.map(([label,value,url])=>link(url,label+' · '+money.format(value))).join('')}</div>`:note?`<p>${escapeHTML(note.label)}. ${escapeHTML(note.detail)} Consulta em ${escapeHTML(note.checkedAt)}.</p><div class="sources">${note.sources.map(([label,url])=>link(url,label)).join('')}</div>`:'';
    return `<details><summary>${escapeHTML(d.name)}</summary>${sourceLinks(drugEvidenceRefs(id))}${clinicalProfiles[id]?clinicalProfileReferences(id):''}${quotes}</details>`;
  }).join('');
  $('evidence').innerHTML=`<div class="evidence-grid">${cards.map(([title,body,refs])=>`<section class="panel"><h2>${title}</h2><p>${body}</p>${sourceLinks(refs)}</section>`).join('')}</div><section class="panel drug-evidence"><h2>Fontes por medicamento</h2><p>Consulte as referências clínicas, as fontes de apresentações e as cotações usadas na estimativa de preço.</p>${drugSources}</section>`;
}

function updateNavigationIndicator(animate=true) {
  const indicator=$('nav-indicator');
  const active=document.querySelector('nav [data-tab][aria-current="page"]');
  if(!indicator||!active||isMobileNav()) {
    if(indicator) indicator.hidden=true;
    return;
  }
  const left=active.offsetLeft-7;
  const width=active.offsetWidth+14;
  indicator.classList.toggle('is-ready',animate&&Boolean(indicator.style.width));
  indicator.style.width=width+'px';
  indicator.style.transform=`translate3d(${left}px,0,0)`;
  indicator.hidden=false;
}

function scheduleNavigationIndicator(animate=true) {
  updateNavigationIndicator(animate);
  requestAnimationFrame(()=>updateNavigationIndicator(false));
}

function isMobileNav() {
  return window.matchMedia('(max-width: 900px)').matches;
}

function setNavDrawer(open) {
  const toggle=$('nav-toggle');
  const backdrop=$('nav-backdrop');
  const drawer=$('nav-wrap');
  const shouldOpen=Boolean(open)&&isMobileNav();
  document.body.classList.toggle('nav-open',shouldOpen);
  if(toggle) {
    toggle.setAttribute('aria-expanded',String(shouldOpen));
    toggle.setAttribute('aria-label',shouldOpen?'Fechar menu':'Abrir menu');
  }
  if(backdrop) backdrop.hidden=!shouldOpen;
  if(drawer) drawer.setAttribute('aria-hidden',shouldOpen||!isMobileNav()?'false':'true');
  if(shouldOpen) $('nav-close')?.focus();
  else if(document.activeElement && drawer?.contains(document.activeElement)) toggle?.focus();
}

function closeNavDrawer() {
  if(document.body.classList.contains('nav-open')) setNavDrawer(false);
}

function route() {
  const tab=currentTab();
  document.querySelectorAll('.view').forEach(view=>view.hidden=view.id!==tab);
  document.querySelectorAll('[data-tab]').forEach(a=>{
    if (a.dataset.tab===tab) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(tab==='desprescricao' && typeof renderDeprescribing==='function') renderDeprescribing();
  if(tab==='interacoes' && typeof renderInteractionChecker==='function') renderInteractionChecker();
  closeNavDrawer();
  scheduleNavigationIndicator();
  window.scrollTo(0,0);
  scheduleNavigationIndicator(false);
  if(tab!=='medicamentos' && drugDialog.open) drugDialog.close();
  syncScenarioUrl();
}
window.addEventListener('hashchange',route);
window.addEventListener('resize',()=>{
  if(!isMobileNav()) setNavDrawer(false);
  scheduleNavigationIndicator(false);
});
if(window.ResizeObserver) new ResizeObserver(()=>scheduleNavigationIndicator(false)).observe($('nav-indicator').parentElement);
document.fonts?.ready.then(()=>scheduleNavigationIndicator(false));
$('nav-toggle')?.addEventListener('click',()=>setNavDrawer(!document.body.classList.contains('nav-open')));
$('nav-close')?.addEventListener('click',()=>setNavDrawer(false));
$('nav-backdrop')?.addEventListener('click',()=>setNavDrawer(false));
document.querySelector('.nav-wrap nav')?.addEventListener('click',(event)=>{
  if(event.target.closest('[data-tab]')) closeNavDrawer();
});
document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape') closeNavDrawer();
});
setNavDrawer(false);
initRadarInteractions(document);
initClinicalProfiles();
const restored=applyScenarioFromUrl();
renderForm();
renderResults();
renderCatalog();
renderEvidence();
route();
urlReady=true;
syncScenarioUrl();
if(restored.drug && (currentTab()==='medicamentos' || location.search.includes('medicamento='))) {
  if(currentTab()!=='medicamentos') location.hash='medicamentos';
  openDrug(restored.drug,{scenario:hasActiveScenario(state)?state:null});
}
if('serviceWorker' in navigator) {
  const registerWorker=()=>navigator.serviceWorker.register('./sw.js').catch(()=>{});
  if(document.readyState==='complete') registerWorker();
  else window.addEventListener('load',registerWorker);
}
