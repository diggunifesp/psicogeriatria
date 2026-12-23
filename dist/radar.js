const radarColors=['#0056bf','#b12619','#006342','#6a2696','#9b5500','#053849','#ad145d','#504800'];
const radarPatterns=['','8 4','3 3','11 3 2 3','5 2','10 5','2 2','7 2 2 2'];
const seriesStyle=i=>[radarColors[i%radarColors.length],radarPatterns[(i+Math.floor(i/radarColors.length))%radarPatterns.length]];
const radarPoint=(axis,value)=>[300+value*50*Math.sin(axis*Math.PI/4),230-value*50*Math.cos(axis*Math.PI/4)];
const radarCoord=point=>point.map(n=>n.toFixed(2)).join(',');

function radarMarker(index,x,y,color,size=4.8) {
  const common=`fill="${color}" stroke="var(--paper)" stroke-width="1.1" vector-effect="non-scaling-stroke"`;
  switch(index%4) {
    case 1:return `<rect data-marker="square" x="${x-size}" y="${y-size}" width="${size*2}" height="${size*2}" rx="1.1" ${common}/>`;
    case 2:return `<polygon data-marker="diamond" points="${x},${y-size*1.25} ${x+size*1.25},${y} ${x},${y+size*1.25} ${x-size*1.25},${y}" ${common}/>`;
    case 3:return `<polygon data-marker="triangle" points="${x},${y-size*1.4} ${x+size*1.3},${y+size} ${x-size*1.3},${y+size}" ${common}/>`;
    default:return `<circle data-marker="circle" cx="${x}" cy="${y}" r="${size}" ${common}/>`;
  }
}

function radarSVG(ids) {
  const buttons=axes.map(([name,full],i)=>`<button type="button" class="radar-axis-button radar-axis-${i}" data-radar-axis="${i}" aria-label="Ver níveis de ${escapeHTML(full)}" aria-pressed="${i===0}"><span class="radar-axis-long">${escapeHTML(name)}</span><span class="radar-axis-short" aria-hidden="true">${escapeHTML(i===6?'Anticolin.':i===7?'Motor':name)}</span></button>`).join('');
  const series=ids.map((id,j)=>{
    const values=drugs[id].profile;
    const [color,pattern]=seriesStyle(j);
    const points=values.map((value,i)=>radarPoint(i,value));
    const coordinates=points.map(radarCoord).join(' ');
    const seen=new Set();
    const markers=points.map((point,i)=>{
      const key=radarCoord(point);
      if(seen.has(key))return '';
      seen.add(key);
      return `<g class="radar-point" data-radar-axis="${i}"><title>${escapeHTML(drugs[id].name+' · '+axes[i][1]+': '+levels[values[i]])}</title>${radarMarker(j,...point,color)}</g>`;
    }).join('');
    return `<g class="radar-series" data-radar-series="${id}"><polygon class="radar-area" points="${coordinates}" fill="${color}" stroke="none"/><polygon class="radar-halo" points="${coordinates}" fill="none" stroke="var(--paper)" stroke-width="6"/><polygon class="radar-line" points="${coordinates}" fill="none" stroke="${color}" stroke-width="2.8" stroke-dasharray="${pattern}"/>${markers}</g>`;
  }).join('');
  return `<div class="radar-stage"><svg class="radar" viewBox="0 0 600 460" role="img" aria-label="Radar de efeitos de ${escapeHTML(ids.map(id=>drugs[id].name).join(', '))}"><desc>O centro representa efeito pouco característico; os três círculos representam baixo, moderado e mais pronunciado. Use os botões dos eixos para consultar os níveis por escrito.</desc><g class="radar-grid">${[1,2,3].map(value=>`<circle cx="300" cy="230" r="${value*50}"/>`).join('')}${axes.map((_,i)=>{const end=radarPoint(i,3);return `<line x1="300" y1="230" x2="${end[0]}" y2="${end[1]}"/>`;}).join('')}<circle cx="300" cy="230" r="3"/></g><g class="radar-axis-hits" aria-hidden="true">${axes.map((_,i)=>{const start=radarPoint(i,.5),end=radarPoint(i,3);return `<line data-radar-axis="${i}" x1="${start[0]}" y1="${start[1]}" x2="${end[0]}" y2="${end[1]}"/>`;}).join('')}</g><g class="radar-series-layer">${series}</g></svg><div class="radar-axes">${buttons}</div></div>`;
}

function radarTable(ids) {
  return ids.length?`<details class="chart-table"><summary>Ver todos os níveis</summary><div class="table-scroll"><table><thead><tr><th scope="col">Característica</th>${ids.map(id=>`<th scope="col">${escapeHTML(drugs[id].name)}</th>`).join('')}</tr></thead><tbody>${axes.map(([,name],i)=>`<tr><th scope="row">${escapeHTML(name)}</th>${ids.map(id=>`<td>${escapeHTML(levels[drugs[id].profile[i]])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`:'';
}

function radarAxisDetails(ids,index=0) {
  return `<h3>${escapeHTML(axes[index][1])}</h3><dl class="radar-readout">${ids.map((id,i)=>`<div data-radar-detail-drug="${id}" style="--series-color:${seriesStyle(i)[0]}"><dt>${escapeHTML(drugs[id].name)}</dt><dd>${escapeHTML(levels[drugs[id].profile[index]])}</dd></div>`).join('')}</dl>`;
}

function radarLegend(ids) {
  return `<div class="chart-legend" aria-label="Destacar medicamento no radar">${ids.map((id,i)=>{
    const [color,pattern]=seriesStyle(i);
    return `<button type="button" class="radar-drug-toggle" data-radar-drug="${id}" aria-label="Destacar ${escapeHTML(drugs[id].name)}" aria-pressed="false" style="--series-color:${color}"><svg width="32" height="18" viewBox="0 0 32 18" aria-hidden="true"><line x1="1" x2="31" y1="9" y2="9" stroke="${color}" stroke-width="2.8" stroke-dasharray="${pattern}"/>${radarMarker(i,16,9,color,3.2)}</svg><span>${escapeHTML(drugs[id].name)}</span></button>`;
  }).join('')}<button type="button" class="radar-reset" data-radar-reset hidden>Ver todos</button></div><p class="radar-focus-status" role="status">Todos os perfis visíveis</p>`;
}

function renderRadar(ids,plan) {
  let activation='';
  if(state.targets.has('fatigue')) {
    const list=plan.options.filter(({id})=>drugs[id].profile?.[0]).sort((a,b)=>drugs[b.id].profile[0]-drugs[a.id].profile[0]);
    if(list.length)activation=`<div class="activation"><h3>Tendência de ativação</h3><div class="activation-list">${list.map(({id})=>`<span><strong>${escapeHTML(drugs[id].name)}</strong> · ${escapeHTML(levels[drugs[id].profile[0]].toLowerCase())}</span>`).join('')}</div><p class="hint">Ativação farmacológica não mede melhora de fadiga.</p></div>`;
  }
  if(ids.length===1) {
    return `<section class="panel profile radar-panel radar-panel-single" data-radar-widget data-radar-ids="${ids[0]}" data-radar-axis-selected="0" aria-labelledby="chart-title"><div class="profile-head"><div><h2 id="chart-title">Perfil de efeitos</h2><p class="section-note">Com um único medicamento, a tabela resume o perfil sem ocupar o gráfico de comparação.</p></div><span class="count">No radar: 1</span></div><details class="radar-single"><summary>Ver gráfico deste medicamento</summary><div class="radar-wrap">${radarSVG(ids)}</div><p class="radar-instruction">Toque ou selecione um eixo para ver o nível.</p><section class="radar-detail" aria-label="Níveis do eixo selecionado" aria-live="off">${radarAxisDetails(ids)}</section></details><p class="hint">Escala qualitativa. Do centro à borda: pouco característico, baixo, moderado e mais pronunciado.</p>${radarTable(ids).replace('<details class="chart-table">','<details class="chart-table" open>')}${activation}</section>`;
  }
  return `<section class="panel profile radar-panel" data-radar-widget data-radar-ids="${ids.join(' ')}" data-radar-axis-selected="0" aria-labelledby="chart-title"><div class="profile-head"><div><h2 id="chart-title">Perfil de efeitos</h2><p class="section-note">Selecione nos cartões e destaque um medicamento pela legenda.</p></div><span class="count">No radar: ${ids.length}</span></div><div class="radar-wrap">${ids.length?radarSVG(ids):'<p class="empty">Marque um medicamento nos cartões para visualizar o radar.</p>'}</div>${ids.length?radarLegend(ids)+'<p class="radar-instruction">Toque ou selecione um eixo para comparar os níveis.</p><section class="radar-detail" aria-label="Níveis do eixo selecionado" aria-live="off">'+radarAxisDetails(ids)+'</section>':''}<p class="hint">Escala qualitativa. Do centro à borda: pouco característico, baixo, moderado e mais pronunciado.</p>${radarTable(ids)}${activation}</section>`;
}

function renderIndividualRadar(id) {
  return `<section class="individual-radar" data-radar-widget data-radar-ids="${id}" data-radar-axis-selected="0" aria-label="Perfil de efeitos de ${escapeHTML(drugs[id].name)}"><h3>Perfil de efeitos</h3><div class="radar-wrap">${radarSVG([id])}</div><p class="radar-instruction">Toque ou selecione um eixo para ver o nível.</p><section class="radar-detail" aria-label="Nível do eixo selecionado" aria-live="off">${radarAxisDetails([id])}</section><p class="hint">Escala qualitativa. Outros riscos constam na ficha.</p>${radarTable([id])}</section>`;
}

function radarWidgetIds(panel) {
  return (panel.dataset.radarIds||'').split(' ').filter(id=>drugs[id]?.profile);
}

function setRadarDrugFocus(panel,id) {
  const ids=radarWidgetIds(panel);
  const focused=ids.includes(id)?id:null;
  panel.dataset.radarFocus=focused||'';
  panel.querySelectorAll('[data-radar-series]').forEach(series=>{
    series.classList.toggle('is-muted',Boolean(focused)&&series.dataset.radarSeries!==focused);
    series.classList.toggle('is-active',series.dataset.radarSeries===focused);
  });
  const layer=panel.querySelector('.radar-series-layer');
  for(const key of focused?[...ids.filter(key=>key!==focused),focused]:ids) {
    const series=Array.from(layer?.children??[]).find(item=>item.dataset.radarSeries===key);
    if(series)layer.appendChild(series);
  }
  panel.querySelectorAll('[data-radar-drug]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.radarDrug===focused)));
  panel.querySelectorAll('[data-radar-detail-drug]').forEach(item=>item.classList.toggle('is-active',item.dataset.radarDetailDrug===focused));
  const reset=panel.querySelector('[data-radar-reset]');
  if(reset)reset.hidden=!focused;
  const status=panel.querySelector('.radar-focus-status');
  const text=focused?drugs[focused].name+' em destaque':'Todos os perfis visíveis';
  if(status&&status.textContent!==text)status.textContent=text;
}

function setRadarAxis(panel,index,announce=false) {
  if(!Number.isInteger(index)||index<0||index>=axes.length)return;
  const detail=panel.querySelector('.radar-detail');
  if(!detail)return;
  detail.setAttribute('aria-live',announce?'polite':'off');
  if(panel.dataset.radarAxisSelected!==String(index)) {
    panel.dataset.radarAxisSelected=String(index);
    detail.innerHTML=radarAxisDetails(radarWidgetIds(panel),index);
    panel.querySelectorAll('.radar-axis-button').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.radarAxis)===index)));
    setRadarDrugFocus(panel,panel.dataset.radarFocus);
  }
}

const radarInteractionRoots=new WeakSet();
function initRadarInteractions(root) {
  if(radarInteractionRoots.has(root))return;
  radarInteractionRoots.add(root);
  root.addEventListener('click',event=>{
    const control=event.target.closest?.('[data-radar-drug],[data-radar-reset],[data-radar-axis]');
    const panel=control?.closest('[data-radar-widget]');
    if(!panel)return;
    if(control.hasAttribute('data-radar-drug'))setRadarDrugFocus(panel,panel.dataset.radarFocus===control.dataset.radarDrug?null:control.dataset.radarDrug);
    else if(control.hasAttribute('data-radar-reset'))setRadarDrugFocus(panel,null);
    else setRadarAxis(panel,Number(control.dataset.radarAxis),true);
  });
  root.addEventListener('pointerover',event=>{
    const axis=event.target.closest?.('[data-radar-axis]');
    const panel=axis?.closest('[data-radar-widget]');
    if(panel)setRadarAxis(panel,Number(axis.dataset.radarAxis));
  });
  root.addEventListener('focusin',event=>{
    const axis=event.target.closest?.('.radar-axis-button');
    const panel=axis?.closest('[data-radar-widget]');
    if(panel)setRadarAxis(panel,Number(axis.dataset.radarAxis),true);
  });
  root.addEventListener('keydown',event=>{
    const panel=event.target.closest?.('[data-radar-widget]');
    if(event.key==='Escape'&&panel?.dataset.radarFocus) {
      setRadarDrugFocus(panel,null);
      event.preventDefault();
    }
  });
}
