const scaleState = {
  tool:'acb',
  acb:{query:'',filter:'all',selected:[]},
  gds15:{},
  phq9:{answers:{},functional:null},
  cam:{},
  npiq:{},
};

const scaleEscape = (value) => String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function scaleRoot() { return document.getElementById('escalas'); }

function currentScaleSummary() {
  if(scaleState.tool==='acb') return acbSummary(scaleState.acb.selected);
  if(scaleState.tool==='gds15') return gds15Summary(scaleState.gds15);
  if(scaleState.tool==='phq9') return phq9Summary(scaleState.phq9.answers,scaleState.phq9.functional);
  if(scaleState.tool==='cam') return camSummary(scaleState.cam);
  return npiqSummary(scaleState.npiq);
}

function resetCurrentScale() {
  if(scaleState.tool==='acb') scaleState.acb={query:'',filter:'all',selected:[]};
  if(scaleState.tool==='gds15') scaleState.gds15={};
  if(scaleState.tool==='phq9') scaleState.phq9={answers:{},functional:null};
  if(scaleState.tool==='cam') scaleState.cam={};
  if(scaleState.tool==='npiq') scaleState.npiq={};
  renderScales();
}

function applyScaleScenario(preset) {
  if(!preset) return;
  state={
    ...emptyScenario(),
    condition:preset.condition??'',
    cognition:preset.cognition??'',
    subtype:preset.subtype??'',
    targets:new Set(preset.targets??[]),
    behaviors:new Set(preset.behaviors??[]),
    risks:new Set(preset.risks??[]),
    safety:new Set(preset.safety??[]),
  };
  compared=null;
  const hasSelection=hasActiveScenario(state);
  $('case-status').textContent=hasSelection?'Cenário carregado':'Sem seleção';
  $('reset').textContent='Limpar cenário';
  renderForm();
  renderResults();
  location.hash='cenario';
}

function scaleActionsHTML(preset,extra='') {
  return `<div class="scale-actions">
    <button type="button" class="button" data-scale-copy>Copiar resultado</button>
    <button type="button" class="button outline" data-scale-clear>Limpar</button>
    ${preset?`<button type="button" class="button outline" data-scale-scenario>Abrir Cenário</button>`:''}
    ${extra}
    <p class="scale-copy-status" id="scale-copy-status" aria-live="polite"></p>
  </div>`;
}

function scaleScorePanel(kicker,score,detail,kind='') {
  return `<aside class="panel scale-score ${kind}" aria-live="polite">
    <p class="eyebrow">${scaleEscape(kicker)}</p>
    <p class="scale-score-value">${scaleEscape(score)}</p>
    <p>${detail}</p>
  </aside>`;
}

function renderAcbTool() {
  const {query,filter,selected}=scaleState.acb;
  const scoreFilter=filter==='all'||filter==='catalog'?null:Number(filter);
  const matches=searchAcbMedications(query,{score:scoreFilter,catalogOnly:filter==='catalog'});
  const result=scoreACB(selected);
  const selectedSet=new Set(selected);
  const list=matches.slice(0,80).map(item=>{
    const checked=selectedSet.has(item.id);
    return `<label class="scale-med ${checked?'is-selected':''} ${item.score>=3?'is-high':item.score===0?'is-zero':''}">
      <input type="checkbox" data-acb-id="${scaleEscape(item.id)}" ${checked?'checked':''}>
      <span><strong>${scaleEscape(item.name)}</strong><small>${scaleEscape(item.group)} · ACB ${item.score}${item.note?` · ${scaleEscape(item.note)}`:''}</small></span>
    </label>`;
  }).join('') || '<p class="panel empty">Nenhum medicamento encontrado. Tente o nome genérico ou comercial.</p>';
  const chosen=result.items.map(item=>{
    const catalog=item.catalogId && typeof drugs!=='undefined' && drugs[item.catalogId];
    const switchable=catalog && typeof switchGuideModeForDrug==='function' && switchGuideModeForDrug(item.catalogId);
    return `<li>
      <strong>${scaleEscape(item.name)}</strong> · ACB ${item.score}
      ${catalog?`<button type="button" class="text-link" data-drug="${scaleEscape(item.catalogId)}">Abrir ficha</button>`:''}
      ${switchable?`<button type="button" class="text-link" data-switch-drug="${scaleEscape(item.catalogId)}">Trocas</button>`:''}
      <button type="button" class="text-link" data-acb-remove="${scaleEscape(item.id)}">Remover</button>
    </li>`;
  }).join('');
  const preset=scaleScenarioPreset('acb',{selectedIds:selected});
  return `<div class="scale-layout">
    <section class="panel scale-form">
      <div class="panel-heading"><span class="mini-icon" aria-hidden="true">Σ</span><div><h2>Carga Anticolinérgica (ACB)</h2><p>Some a pontuação ACB 1, 2 ou 3. Fármacos do catálogo com ACB 0 aparecem na busca.</p></div></div>
      <div class="field"><label for="acb-search">Buscar medicamento</label><input id="acb-search" type="search" value="${scaleEscape(query)}" placeholder="Ex. oxibutinina, amitriptilina, sertralina…"></div>
      <div class="scale-filters" role="group" aria-label="Filtro da lista ACB">
        ${[['all','Todos'],['catalog','Catálogo'],['3','ACB 3'],['2','ACB 2'],['1','ACB 1'],['0','ACB 0']].map(([id,label])=>`<button type="button" class="${filter===id?'is-active':''}" data-acb-filter="${id}" aria-pressed="${filter===id}">${label}</button>`).join('')}
      </div>
      <p class="hint">${matches.length} ${matches.length===1?'medicamento':'medicamentos'} nesta busca. A lista ACB 2012 classifica levomepromazina como 2.</p>
      <div class="scale-med-list">${list}</div>
    </section>
    <div class="scale-side">
      ${scaleScorePanel('ESCORE ACB',String(result.total),scaleEscape(result.label),result.alert?'is-alert':result.tier==='low'?'is-watch':'')}
      <section class="panel scale-selected">
        <h3>Selecionados</h3>
        ${chosen?`<ul>${chosen}</ul>`:'<p class="hint">Nenhum medicamento selecionado.</p>'}
        ${result.alert?'<p class="scale-alert">Carga ≥ 3: revisar prescrição, considerar substituição ou desprescrição e abrir a ficha ou a aba Desprescrição quando o fármaco estiver no catálogo.</p><p><button type="button" class="button outline" data-open-deprescribing="anticholinergic">Ver guia de desprescrição</button></p>':''}
      </section>
      ${scaleActionsHTML(preset)}
      <p class="hint">Fonte: Anticholinergic Cognitive Burden Scale (Boustani et al. / Campbell et al.; Aging Brain Care, 2012). Escore ≥ 3 é considerado clinicamente relevante.</p>
    </div>
  </div>`;
}

function renderGdsTool() {
  const result=scoreGDS15(scaleState.gds15);
  const items=GDS15_ITEMS.map(item=>{
    const answer=scaleState.gds15[item.id]??'';
    return `<fieldset class="scale-item">
      <legend>${item.id}. ${scaleEscape(item.text)}</legend>
      <div class="scale-choice" role="group" aria-label="Resposta do item ${item.id}">
        <button type="button" class="${answer==='sim'?'is-active':''}" data-gds-item="${item.id}" data-gds-answer="sim" aria-pressed="${answer==='sim'}">Sim</button>
        <button type="button" class="${answer==='nao'?'is-active':''}" data-gds-item="${item.id}" data-gds-answer="nao" aria-pressed="${answer==='nao'}">Não</button>
      </div>
    </fieldset>`;
  }).join('');
  const preset=scaleScenarioPreset('gds15',{answers:scaleState.gds15});
  return `<div class="scale-layout">
    <section class="panel scale-form">
      <div class="panel-heading"><span class="mini-icon" aria-hidden="true">15</span><div><h2>GDS-15 · Depressão geriátrica</h2><p>Responda Sim ou Não. Nos itens 1, 5, 7, 11 e 13, o “Não” vale 1 ponto.</p></div></div>
      ${items}
    </section>
    <div class="scale-side">
      ${scaleScorePanel('GDS-15',`${result.total}/15`,scaleEscape(result.label)+(result.complete?(result.screeningPositive?' Rastreio brasileiro positivo no corte 5/6.':' Corte brasileiro 5/6: escore ≥ 6 sugere caso.'):''),result.total>=6?'is-watch':'')}
      ${scaleActionsHTML(preset)}
      <p class="hint">Fonte: Yesavage / Sheikh; validação brasileira Almeida & Almeida, 1999. Faixas: 0–4 sem indício, 5–8 leves, 9–11 moderados, 12–15 graves. O corte 5/6 da validação brasileira considera 6 ou mais como rastreio positivo.</p>
    </div>
  </div>`;
}

function renderPhqTool() {
  const result=scorePHQ9(scaleState.phq9.answers,scaleState.phq9.functional);
  const items=PHQ9_ITEMS.map((text,index)=>{
    const id=index+1;
    const value=scaleState.phq9.answers[id];
    return `<fieldset class="scale-item">
      <legend>${id}. ${scaleEscape(text)}</legend>
      <div class="scale-choice scale-choice-4" role="group" aria-label="Frequência do item ${id}">
        ${PHQ9_OPTIONS.map(([score,label])=>`<button type="button" class="${value===score?'is-active':''}" data-phq-item="${id}" data-phq-score="${score}" aria-pressed="${value===score}"><span>${score}</span>${scaleEscape(label)}</button>`).join('')}
      </div>
    </fieldset>`;
  }).join('');
  const preset=scaleScenarioPreset('phq9',scaleState.phq9);
  return `<div class="scale-layout">
    <section class="panel scale-form">
      <div class="panel-heading"><span class="mini-icon" aria-hidden="true">9</span><div><h2>PHQ-9 · Rastreio e gravidade</h2><p>Durante as últimas 2 semanas, com que frequência você foi incomodado/a por qualquer um dos problemas abaixo?</p></div></div>
      ${items}
      <fieldset class="scale-item">
        <legend>10. Se você assinalou qualquer um dos problemas, indique o grau de dificuldade que os mesmos lhe causaram para realizar seu trabalho, tomar conta das coisas em casa ou para se relacionar com as pessoas?</legend>
        <div class="scale-choice scale-choice-4" role="group" aria-label="Impacto funcional">
          ${PHQ9_FUNCTION_OPTIONS.map(([score,label])=>`<button type="button" class="${scaleState.phq9.functional===score?'is-active':''}" data-phq-function="${score}" aria-pressed="${scaleState.phq9.functional===score}">${scaleEscape(label)}</button>`).join('')}
        </div>
      </fieldset>
    </section>
    <div class="scale-side">
      ${scaleScorePanel('PHQ-9',`${result.total}/27`,scaleEscape(result.label),result.safetyAlert?'is-alert':result.total>=10?'is-watch':'')}
      ${result.safetyAlert?'<section class="panel scale-alert" role="alert"><strong>Alerta de segurança</strong><p>O item 9 (pensamentos de que seria melhor estar morto ou de se ferir) foi ≥ 1. Realize imediatamente avaliação de risco de suicídio. Havendo perigo atual, acione a emergência local ou o SAMU 192.</p></section>':''}
      ${scaleActionsHTML(preset)}
      <p class="hint">Fonte: Kroenke, Spitzer e Williams; versão brasileira e validação Santos et al. Faixas: 0–4 mínimo, 5–9 leve, 10–14 moderado, 15–19 moderadamente grave, 20–27 grave. O item 10 não entra no escore e segue no resumo copiável.</p>
    </div>
  </div>`;
}

function renderCamTool() {
  const result=scoreCAM(scaleState.cam);
  const items=CAM_CRITERIA.map((criterion,index)=>{
    const value=scaleState.cam[criterion.id];
    return `<fieldset class="scale-item">
      <legend>${index+1}. ${scaleEscape(criterion.title)}</legend>
      <p class="hint">${scaleEscape(criterion.prompt)}</p>
      <div class="scale-choice" role="group" aria-label="${scaleEscape(criterion.title)}">
        <button type="button" class="${value===true?'is-active':''}" data-cam-id="${criterion.id}" data-cam-value="1" aria-pressed="${value===true}">Presente</button>
        <button type="button" class="${value===false?'is-active':''}" data-cam-id="${criterion.id}" data-cam-value="0" aria-pressed="${value===false}">Ausente</button>
      </div>
    </fieldset>`;
  }).join('');
  const preset=scaleScenarioPreset('cam',{answers:scaleState.cam});
  return `<div class="scale-layout">
    <section class="panel scale-form">
      <div class="panel-heading"><span class="mini-icon" aria-hidden="true">!</span><div><h2>CAM · Delirium</h2><p>Delirium provável exige (1) e (2) e [(3) ou (4)].</p></div></div>
      ${items}
    </section>
    <div class="scale-side">
      ${scaleScorePanel('CAM',result.complete?(result.positive?'Positivo':'Negativo'):'—',scaleEscape(result.label),result.positive?'is-alert':'')}
      ${result.positive?`<section class="panel scale-alert"><strong>Quando o CAM é positivo</strong><p>Priorize causas médicas agudas: infecção, distúrbio hidroeletrolítico, dor, retenção urinária, fecaloma e hipóxia. Revise fármacos iatrogênicos e anticolinérgicos.</p><div class="action-links"><button type="button" class="button outline" data-scale-tool="acb">Abrir calculadora ACB</button></div></section>`:''}
      ${scaleActionsHTML(preset)}
      <p class="hint">Fonte: Inouye et al.; validação brasileira Fabbri et al., 2001. O CAM apoia a detecção; o diagnóstico e a investigação etiológica permanecem clínicos.</p>
    </div>
  </div>`;
}

function renderNpiqTool() {
  const result=scoreNPIQ(scaleState.npiq);
  const items=NPIQ_DOMAINS.map(domain=>{
    const entry=scaleState.npiq[domain.id]??{};
    return `<fieldset class="scale-item">
      <legend>${scaleEscape(domain.name)}</legend>
      <p class="hint">${scaleEscape(domain.prompt)}</p>
      <div class="scale-choice" role="group" aria-label="${scaleEscape(domain.name)} presente ou ausente">
        <button type="button" class="${entry.present===true?'is-active':''}" data-npiq-id="${domain.id}" data-npiq-present="1" aria-pressed="${entry.present===true}">Presente</button>
        <button type="button" class="${entry.present===false?'is-active':''}" data-npiq-id="${domain.id}" data-npiq-present="0" aria-pressed="${entry.present===false}">Ausente</button>
      </div>
      ${entry.present===true?`<div class="npiq-follow">
        <p>Gravidade</p>
        <div class="scale-choice" role="group" aria-label="Gravidade de ${scaleEscape(domain.name)}">${NPIQ_SEVERITY.map(([score,label])=>`<button type="button" class="${entry.severity===score?'is-active':''}" data-npiq-id="${domain.id}" data-npiq-severity="${score}" aria-pressed="${entry.severity===score}">${score} · ${label}</button>`).join('')}</div>
        <p>Desgaste do cuidador</p>
        <div class="scale-choice scale-choice-distress" role="group" aria-label="Desgaste do cuidador em ${scaleEscape(domain.name)}">${NPIQ_DISTRESS.map(([score,label])=>`<button type="button" class="${entry.distress===score?'is-active':''}" data-npiq-id="${domain.id}" data-npiq-distress="${score}" aria-pressed="${entry.distress===score}">${score} · ${label}</button>`).join('')}</div>
      </div>`:''}
    </fieldset>`;
  }).join('');
  const preset=scaleScenarioPreset('npiq',{answers:scaleState.npiq});
  const top=result.predominant.map(domain=>domain.name).join(', ')||'nenhum ainda';
  return `<div class="scale-layout">
    <section class="panel scale-form">
      <div class="panel-heading"><span class="mini-icon" aria-hidden="true">12</span><div><h2>NPI-Q · Sintomas neuropsiquiátricos</h2><p>Para cada domínio presente, informe gravidade (1–3) e desgaste do cuidador (0–5).</p></div></div>
      ${items}
    </section>
    <div class="scale-side">
      ${scaleScorePanel('NPI-Q',`${result.severityTotal}/36`, `Domínios presentes: ${result.presentCount}/12. Desgaste do cuidador: ${result.distressTotal}/60. Predominantes: ${scaleEscape(top)}.`, result.high?'is-watch':'')}
      ${scaleActionsHTML(preset)}
      <p class="hint">Fonte: Kaufer et al.; validação brasileira Camozzato et al. Gravidade total 0–36; desgaste 0–60.</p>
    </div>
  </div>`;
}

function renderScales() {
  const root=scaleRoot();
  if(!root) return;
  const tool=SCALE_TOOLS.find(item=>item.id===scaleState.tool)??SCALE_TOOLS[0];
  root.querySelector('#scale-tools').innerHTML=SCALE_TOOLS.map(item=>`<button type="button" class="${item.id===tool.id?'is-active':''}" data-scale-tool="${item.id}" aria-pressed="${item.id===tool.id}"><strong>${scaleEscape(item.short)}</strong><span>${scaleEscape(item.detail??item.label)}</span></button>`).join('');
  const body=tool.id==='acb'?renderAcbTool():tool.id==='gds15'?renderGdsTool():tool.id==='phq9'?renderPhqTool():tool.id==='cam'?renderCamTool():renderNpiqTool();
  root.querySelector('#scale-body').innerHTML=body;
}

function flashScaleCopy(message) {
  const status=document.getElementById('scale-copy-status');
  const button=scaleRoot()?.querySelector('[data-scale-copy]');
  if(status) status.textContent=message;
  if(button) button.textContent=message==='Resultado copiado!'?'Resultado copiado!':'Copiar resultado';
  window.clearTimeout(flashScaleCopy.timer);
  flashScaleCopy.timer=window.setTimeout(()=>{
    if(status) status.textContent='';
    if(button) button.textContent='Copiar resultado';
  },2200);
}

function initScales() {
  const root=scaleRoot();
  if(!root) return;
  renderScales();
  root.addEventListener('click',(event)=>{
    const tool=event.target.closest('[data-scale-tool]');
    if(tool) {
      scaleState.tool=tool.dataset.scaleTool;
      renderScales();
      return;
    }
    const filter=event.target.closest('[data-acb-filter]');
    if(filter) {
      scaleState.acb.filter=filter.dataset.acbFilter;
      renderScales();
      return;
    }
    const remove=event.target.closest('[data-acb-remove]');
    if(remove) {
      scaleState.acb.selected=scaleState.acb.selected.filter(id=>id!==remove.dataset.acbRemove);
      renderScales();
      return;
    }
    const gds=event.target.closest('[data-gds-item]');
    if(gds) {
      scaleState.gds15[gds.dataset.gdsItem]=gds.dataset.gdsAnswer;
      renderScales();
      return;
    }
    const phq=event.target.closest('[data-phq-item]');
    if(phq) {
      scaleState.phq9.answers[phq.dataset.phqItem]=Number(phq.dataset.phqScore);
      renderScales();
      return;
    }
    const functional=event.target.closest('[data-phq-function]');
    if(functional) {
      scaleState.phq9.functional=Number(functional.dataset.phqFunction);
      renderScales();
      return;
    }
    const cam=event.target.closest('[data-cam-id]');
    if(cam) {
      scaleState.cam[cam.dataset.camId]=cam.dataset.camValue==='1';
      renderScales();
      return;
    }
    const npiqPresent=event.target.closest('[data-npiq-present]');
    if(npiqPresent) {
      const id=npiqPresent.dataset.npiqId;
      const present=npiqPresent.dataset.npiqPresent==='1';
      scaleState.npiq[id]=present?{present:true,severity:scaleState.npiq[id]?.severity??null,distress:scaleState.npiq[id]?.distress??null}:{present:false};
      renderScales();
      return;
    }
    const npiqSeverity=event.target.closest('[data-npiq-severity]');
    if(npiqSeverity) {
      const id=npiqSeverity.dataset.npiqId;
      scaleState.npiq[id]={...(scaleState.npiq[id]??{present:true}),present:true,severity:Number(npiqSeverity.dataset.npiqSeverity)};
      renderScales();
      return;
    }
    const npiqDistress=event.target.closest('[data-npiq-distress]');
    if(npiqDistress) {
      const id=npiqDistress.dataset.npiqId;
      scaleState.npiq[id]={...(scaleState.npiq[id]??{present:true}),present:true,distress:Number(npiqDistress.dataset.npiqDistress)};
      renderScales();
      return;
    }
    if(event.target.closest('[data-scale-copy]')) {
      copyText(currentScaleSummary()).then(()=>flashScaleCopy('Resultado copiado!')).catch(()=>flashScaleCopy('Não foi possível copiar o resultado.'));
      return;
    }
    if(event.target.closest('[data-scale-clear]')) {
      resetCurrentScale();
      return;
    }
    if(event.target.closest('[data-scale-scenario]')) {
      const payload=scaleState.tool==='acb'?{selectedIds:scaleState.acb.selected}:scaleState.tool==='phq9'?scaleState.phq9:{answers:scaleState.tool==='gds15'?scaleState.gds15:scaleState.tool==='cam'?scaleState.cam:scaleState.npiq};
      applyScaleScenario(scaleScenarioPreset(scaleState.tool,payload));
    }
  });
  root.addEventListener('input',(event)=>{
    if(event.target.id!=='acb-search') return;
    scaleState.acb.query=event.target.value;
    const caret=event.target.selectionStart;
    renderScales();
    const field=document.getElementById('acb-search');
    if(field) {
      field.focus();
      field.setSelectionRange(caret,caret);
    }
  });
  root.addEventListener('change',(event)=>{
    const box=event.target.closest('[data-acb-id]');
    if(!box) return;
    const id=box.dataset.acbId;
    scaleState.acb.selected=box.checked?[...new Set([...scaleState.acb.selected,id])]:scaleState.acb.selected.filter(item=>item!==id);
    renderScales();
  });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initScales);
else initScales();
