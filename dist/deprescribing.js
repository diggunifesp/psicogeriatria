const deprescribingState = {
  guideId:'bzd',
  drugId:'clonazepam',
  startDose:'2',
  highlight:false,
};

const deprescribingEscape = (value) => String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function currentGuide() {
  return findDeprescribingGuide(deprescribingState.guideId)??DEPRESCRIBING_GUIDES[0];
}

function renderDeprescribing() {
  const root=document.getElementById('deprescribing-panel');
  if(!root) return;
  const guide=currentGuide();
  if(!guide.drugs.some(drug=>drug.id===deprescribingState.drugId)) deprescribingState.drugId=guide.drugs[0].id;
  const drug=findDeprescribingDrug(guide.id,deprescribingState.drugId)??guide.drugs[0];
  if(!deprescribingState.startDose) deprescribingState.startDose=String(drug.typical);
  const schedule=generateTaperSchedule({guideId:guide.id,drugId:drug.id,startDose:deprescribingState.startDose});
  const guideButtons=DEPRESCRIBING_GUIDES.map(item=>`<button type="button" class="${item.id===guide.id?'is-active':''}${deprescribingState.highlight&&item.id===guide.id?' is-highlighted':''}" data-deprescribing-guide="${item.id}" aria-pressed="${item.id===guide.id}">${deprescribingEscape(item.short)}</button>`).join('');
  const consider=guide.consider.map(item=>`<li>${deprescribingEscape(item)}</li>`).join('');
  const taper=guide.taper.map(item=>`<li>${deprescribingEscape(item)}</li>`).join('');
  const monitor=guide.monitor.map(item=>`<li>${deprescribingEscape(item)}</li>`).join('');
  const rows=guide.withdrawalVsRelapse.map(([topic,withdrawal,relapse])=>`<tr><th scope="row">${deprescribingEscape(topic)}</th><td>${deprescribingEscape(withdrawal)}</td><td>${deprescribingEscape(relapse)}</td></tr>`).join('');
  const hidePercent=Boolean(schedule.direct || (schedule.ok && schedule.steps.length<=2));
  const steps=schedule.ok?schedule.steps.map(step=>`<li><span class="step-number">${step.index}</span><div><strong>${deprescribingEscape(step.weekLabel)}</strong><p>${deprescribingEscape(step.doseLabel)}${hidePercent?'':' · '+step.percent+'% da dose inicial'}</p><p class="hint">${deprescribingEscape(step.note)}</p></div></li>`).join(''):'';
  root.innerHTML=`
    <div class="deprescribing-guides" role="group" aria-label="Classes de desprescrição">${guideButtons}</div>
    <article class="panel deprescribing-card${deprescribingState.highlight?' is-highlighted':''}" ${deprescribingState.highlight?'id="deprescribing-highlight"':''}>
      <p class="eyebrow">GUIA PRÁTICO</p>
      <h2>${deprescribingEscape(guide.title)}</h2>
      <p>${deprescribingEscape(guide.summary)}</p>
      <section>
        <h3>Esquema prático de redução gradual</h3>
        <ol>${taper}</ol>
      </section>
      <details class="deprescribing-fold">
        <summary>Quando considerar desprescrição</summary>
        <ul>${consider}</ul>
      </details>
      <details class="deprescribing-fold">
        <summary>Retirada vs recaída</summary>
        <div class="deprescribing-table-wrap">
          <table class="deprescribing-table">
            <thead><tr><th>Eixo</th><th>Retirada / descontinuação</th><th>Recaída</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </details>
      <details class="deprescribing-fold">
        <summary>Monitoramento e sinais de alerta</summary>
        <ul>${monitor}</ul>
      </details>
      <section class="deprescribing-simulator">
        <h3>Simulador simples de etapas de redução</h3>
        <p class="hint">O cronograma é ilustrativo. O ajuste é individualizado pelo médico conforme formulação, fragilidade e tolerância.</p>
        <div class="form-cols">
          <div class="field"><label for="deprescribing-drug">Fármaco</label><select id="deprescribing-drug">${guide.drugs.map(item=>`<option value="${item.id}" ${item.id===drug.id?'selected':''}>${deprescribingEscape(item.name)}</option>`).join('')}</select></div>
          <div class="field"><label for="deprescribing-dose">Dose inicial (${deprescribingEscape(drug.unit)}/dia)</label><input id="deprescribing-dose" type="number" min="0.125" step="any" inputmode="decimal" value="${deprescribingEscape(deprescribingState.startDose)}"></div>
        </div>
        ${drug.note?`<p class="hint">${deprescribingEscape(drug.note)}</p>`:''}
        ${schedule.ok?`<ol class="deprescribing-steps">${steps}</ol>`:`<p class="hint">${deprescribingEscape(schedule.error||'Informe uma dose inicial válida.')}</p>`}
        <p class="deprescribing-warning">${deprescribingEscape(DEPRESCRIBING_DISCLAIMER)}</p>
      </section>
      <div class="interaction-actions">
        <button type="button" class="button" data-deprescribing-copy>Copiar plano de desprescrição</button>
        <p class="interaction-copy-status" id="deprescribing-copy-status" aria-live="polite"></p>
      </div>
      <p class="hint">Fontes: deprescribing.org, Critérios de Beers (AGS), STOPP/START, Maudsley Deprescribing Guidelines e Psychiatrienet.</p>
    </article>`;
}

function flashDeprescribingCopy(message) {
  const status=document.getElementById('deprescribing-copy-status');
  const button=document.querySelector('[data-deprescribing-copy]');
  if(status) status.textContent=message;
  if(button) button.textContent=message==='Resumo copiado!'?'Resumo copiado!':'Copiar plano de desprescrição';
  window.clearTimeout(flashDeprescribingCopy.timer);
  flashDeprescribingCopy.timer=window.setTimeout(()=>{
    if(status) status.textContent='';
    if(button) button.textContent='Copiar plano de desprescrição';
  },2200);
}

function openDeprescribingGuide(guideId='bzd', drugId='') {
  if(findDeprescribingGuide(guideId)) {
    deprescribingState.guideId=guideId;
    const guide=findDeprescribingGuide(guideId);
    const selected=guide.drugs.find(item=>item.id===drugId)??guide.drugs[0];
    deprescribingState.drugId=selected.id;
    deprescribingState.startDose=String(selected.typical);
  }
  deprescribingState.highlight=true;
  renderDeprescribing();
  if(document.getElementById('drug-dialog')?.open) document.getElementById('drug-dialog').close();
  location.hash='desprescricao';
  const card=document.getElementById('deprescribing-highlight');
  card?.scrollIntoView({behavior:'smooth',block:'start'});
}

function initDeprescribing() {
  const root=document.getElementById('desprescricao');
  if(!root) return;
  renderDeprescribing();
  root.addEventListener('click',(event)=>{
    const guide=event.target.closest('[data-deprescribing-guide]');
    if(guide) {
      deprescribingState.guideId=guide.dataset.deprescribingGuide;
      const selected=findDeprescribingGuide(deprescribingState.guideId);
      deprescribingState.drugId=selected.drugs[0].id;
      deprescribingState.startDose=String(selected.drugs[0].typical);
      deprescribingState.highlight=false;
      renderDeprescribing();
    }
    if(event.target.closest('[data-deprescribing-copy]')) {
      copyText(deprescribingPlanSummary(deprescribingState)).then(()=>flashDeprescribingCopy('Resumo copiado!')).catch(()=>flashDeprescribingCopy('Não foi possível copiar o plano.'));
    }
  });
  root.addEventListener('change',(event)=>{
    if(event.target.id==='deprescribing-drug') {
      deprescribingState.drugId=event.target.value;
      const drug=findDeprescribingDrug(deprescribingState.guideId,deprescribingState.drugId);
      if(drug) deprescribingState.startDose=String(drug.typical);
      renderDeprescribing();
    }
  });
  root.addEventListener('input',(event)=>{
    if(event.target.id!=='deprescribing-dose') return;
    deprescribingState.startDose=event.target.value;
    renderDeprescribing();
    const field=document.getElementById('deprescribing-dose');
    if(field) {
      field.focus();
      field.setSelectionRange(field.value.length,field.value.length);
    }
  });
  document.addEventListener('click',(event)=>{
    const open=event.target.closest('[data-open-deprescribing]');
    if(!open) return;
    openDeprescribingGuide(open.dataset.openDeprescribing||'anticholinergic');
  });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initDeprescribing);
else initDeprescribing();
