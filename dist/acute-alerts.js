function acuteEscape(value) {
  return String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function acuteAlertCardsHTML() {
  return acuteAlertProtocols.map(card=>`<article class="acute-card is-${acuteEscape(card.severity)}" id="alerta-${acuteEscape(card.id)}">
    <header>
      <span class="severity-badge">${card.severity==='critico'?'Crítico':'Grave'}</span>
      <h3>${acuteEscape(card.title)}</h3>
    </header>
    <section><h4>Quando suspeitar</h4><ul>${card.suspect.map(item=>`<li>${acuteEscape(item)}</li>`).join('')}</ul></section>
    <section><h4>Conduta imediata</h4><ul>${card.actions.map(item=>`<li>${acuteEscape(item)}</li>`).join('')}</ul></section>
    <section><h4>O que evitar</h4><ul>${card.avoid.map(item=>`<li>${acuteEscape(item)}</li>`).join('')}</ul></section>
    <button type="button" class="button" data-copy-acute="${acuteEscape(card.id)}">Copiar resumo de alerta</button>
    <p class="copy-status" data-copy-acute-status="${acuteEscape(card.id)}" aria-live="polite"></p>
  </article>`).join('');
}

function renderAcuteAlertsDialog() {
  const body=document.getElementById('acute-alerts-body');
  if(body) body.innerHTML=`<p class="acute-lead">Seis condutas de referência para o idoso. Use junto com o protocolo local e a emergência quando houver risco imediato.</p>${acuteAlertCardsHTML()}<p class="hint">${acuteEscape(ACUTE_ALERT_DISCLAIMER)}</p>`;
}

function openAcuteAlerts(focusId='') {
  const dialog=document.getElementById('acute-alerts-dialog');
  if(!dialog) return;
  renderAcuteAlertsDialog();
  if(document.getElementById('drug-dialog')?.open) document.getElementById('drug-dialog').close();
  if(typeof closeNavDrawer==='function') closeNavDrawer();
  if(!dialog.open) dialog.showModal();
  const target=focusId?dialog.querySelector(`#alerta-${focusId}`):dialog.querySelector('h2');
  target?.focus?.({preventScroll:true});
  dialog.querySelector('.acute-alerts-body')?.scrollTo(0,0);
}

function flashCopyButton(button,status,okLabel,idleLabel) {
  if(button) button.textContent=okLabel;
  if(status) status.textContent=okLabel;
  window.clearTimeout(flashCopyButton.timer);
  flashCopyButton.timer=window.setTimeout(()=>{
    if(button) button.textContent=idleLabel;
    if(status) status.textContent='';
  },2200);
}

function initAcuteAlerts() {
  const dialog=document.getElementById('acute-alerts-dialog');
  if(!dialog) return;
  renderAcuteAlertsDialog();
  document.addEventListener('click',(event)=>{
    const open=event.target.closest('[data-open-acute-alerts]');
    if(open) {
      event.preventDefault();
      openAcuteAlerts(open.dataset.openAcuteAlerts||'');
      return;
    }
    const copyAcute=event.target.closest('[data-copy-acute]');
    if(copyAcute) {
      const id=copyAcute.dataset.copyAcute;
      const status=document.querySelector(`[data-copy-acute-status="${id}"]`);
      copyText(acuteAlertCopy(id)).then(()=>flashCopyButton(copyAcute,status,'Resumo copiado!','Copiar resumo de alerta')).catch(()=>flashCopyButton(copyAcute,status,'Não foi possível copiar.','Copiar resumo de alerta'));
      return;
    }
    const copyMonitor=event.target.closest('[data-copy-monitoring]');
    if(copyMonitor) {
      const id=copyMonitor.dataset.copyMonitoring;
      const status=document.querySelector(`[data-copy-monitoring-status="${id}"]`);
      copyText(practicalMonitoringCopy(id)).then(()=>flashCopyButton(copyMonitor,status,'Plano copiado!','Copiar plano de monitoramento')).catch(()=>flashCopyButton(copyMonitor,status,'Não foi possível copiar.','Copiar plano de monitoramento'));
    }
  });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initAcuteAlerts);
else initAcuteAlerts();
