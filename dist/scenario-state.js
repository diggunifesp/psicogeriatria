const SCENARIO_TABS = ['cenario','medicamentos','trocas','desprescricao','associacoes','interacoes','escalas','evidencias'];
const SCENARIO_LIST_PARAMS = {
  sintomas:'targets',
  comportamentos:'behaviors',
  riscos:'risks',
  seguranca:'safety',
};
const SCENARIO_AMYLOID_KEYS = ['amyloidDiagnosis','apoe','amyloidMri','amyloidBleeding'];
const CLINICAL_SUMMARY_DISCLAIMER = 'Aviso: ferramenta de apoio à decisão clínica destinada a médicos. Não substitui o julgamento clínico individualizado, a avaliação presencial nem a bula vigente.';
const escapeScenarioHTML = (value) => String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function emptyScenarioState() {
  return {condition:'',cognition:'',subtype:'',targets:new Set(),behaviors:new Set(),risks:new Set(),safety:new Set(),sus:false,cognitiveReview:'',antiAmyloid:{},priorTrials:new Set()};
}

function clonePriorTrials(value) {
  if(typeof normalizePriorTrials==='function') return normalizePriorTrials(value);
  const ids=!value ? [] : Array.isArray(value) ? value : typeof value[Symbol.iterator]==='function' ? [...value] : [];
  return new Set(ids.filter(id=>typeof id==='string' && (typeof drugs==='undefined' || drugs[id])));
}

function cloneScenarioState(state) {
  return {
    condition:state?.condition??'',
    cognition:state?.cognition??'',
    subtype:state?.subtype??'',
    targets:new Set(state?.targets??[]),
    behaviors:new Set(state?.behaviors??[]),
    risks:new Set(state?.risks??[]),
    safety:new Set(state?.safety??[]),
    sus:Boolean(state?.sus),
    cognitiveReview:state?.cognitiveReview??'',
    antiAmyloid:{...(state?.antiAmyloid??{})},
    priorTrials:clonePriorTrials(state?.priorTrials??[]),
  };
}

function hasActiveScenario(state) {
  if(!state) return false;
  return Boolean(
    state.condition || state.cognition || state.subtype ||
    state.targets?.size || state.behaviors?.size || state.risks?.size || state.safety?.size ||
    state.sus || state.cognitiveReview || Object.values(state.antiAmyloid??{}).some(Boolean) ||
    clonePriorTrials(state.priorTrials).size
  );
}

function knownIds(map) {
  return new Set(Object.keys(map??{}));
}

function allowedValues(list, allowed) {
  return [...new Set((list??[]).filter(id=>allowed.has(id)))];
}

function subtypeOptions(condition) {
  return new Set((conditions[condition]?.[2]??[]).map(([id])=>id));
}

function serializeScenarioState(state,{drug='',tab=''}={}) {
  const params=new URLSearchParams();
  const snapshot=cloneScenarioState(state);
  if(snapshot.condition && conditions[snapshot.condition]) params.set('quadro',snapshot.condition);
  if(snapshot.cognition && cognition[snapshot.cognition]) params.set('cognicao',snapshot.cognition);
  if(snapshot.subtype && subtypeOptions(snapshot.condition).has(snapshot.subtype)) params.set('apresentacao',snapshot.subtype);
  const lists=[
    ['sintomas',snapshot.targets,knownIds(targets)],
    ['comportamentos',snapshot.behaviors,knownIds(typeof bpsdClusters==='undefined'?{}:bpsdClusters)],
    ['riscos',snapshot.risks,knownIds(risks)],
    ['seguranca',snapshot.safety,knownIds(safety)],
  ];
  for(const [key,values,allowed] of lists) {
    const selected=allowedValues([...values],allowed).sort();
    if(selected.length) params.set(key,selected.join(','));
  }
  if(snapshot.sus) params.set('sus','1');
  const tried=allowedValues([...snapshot.priorTrials],knownIds(drugs)).sort();
  if(tried.length) params.set('tried',tried.join(','));
  if(snapshot.cognitiveReview && cognitiveReviewChoices.some(([id])=>id===snapshot.cognitiveReview)) params.set('revisao',snapshot.cognitiveReview);
  for(const key of SCENARIO_AMYLOID_KEYS) {
    const value=snapshot.antiAmyloid[key];
    const choices=antiAmyloidFields[key]?.[1]??[];
    if(value && choices.some(([id])=>id===value)) params.set(key,value);
  }
  if(drug && drugs[drug]) params.set('medicamento',drug);
  const hash=SCENARIO_TABS.includes(tab)?tab:'';
  return {params,search:params.toString(),hash};
}

function parseScenarioSearch(search) {
  const params=search instanceof URLSearchParams ? search : new URLSearchParams(String(search??'').replace(/^\?/,''));
  const state=emptyScenarioState();
  const condition=params.get('quadro')??'';
  const cog=params.get('cognicao')??'';
  if(conditions[condition]) state.condition=condition;
  if(cognition[cog]) state.cognition=cog;
  const subtype=params.get('apresentacao')??'';
  if(subtype && subtypeOptions(state.condition).has(subtype)) state.subtype=subtype;
  const split=(key)=>String(params.get(key)??'').split(',').map(item=>item.trim()).filter(Boolean);
  state.targets=new Set(allowedValues(split('sintomas'),knownIds(targets)));
  state.behaviors=new Set(allowedValues(split('comportamentos'),knownIds(typeof bpsdClusters==='undefined'?{}:bpsdClusters)));
  state.risks=new Set(allowedValues(split('riscos'),knownIds(risks)));
  state.safety=new Set(allowedValues(split('seguranca'),knownIds(safety)));
  state.sus=params.get('sus')==='1';
  state.priorTrials=new Set(allowedValues(split('tried'),knownIds(drugs)));
  const review=params.get('revisao')??'';
  if(cognitiveReviewChoices.some(([id])=>id===review)) state.cognitiveReview=review;
  for(const key of SCENARIO_AMYLOID_KEYS) {
    const value=params.get(key)??'';
    const choices=antiAmyloidFields[key]?.[1]??[];
    if(value && choices.some(([id])=>id===value)) state.antiAmyloid[key]=value;
  }
  const drug=params.get('medicamento')??'';
  return {state,drug:drugs[drug]?drug:'',raw:params};
}

function scenarioShareUrl({origin='',pathname='/',state,drug='',tab='cenario'}={}) {
  const {search,hash}=serializeScenarioState(state,{drug,tab});
  const path=pathname||'/';
  return `${origin}${path}${search?`?${search}`:''}${hash?`#${hash}`:''}`;
}

function scenarioContextParts(state) {
  const snapshot=cloneScenarioState(state);
  const parts=[];
  if(snapshot.condition) {
    const quadro=snapshot.condition==='reference'
      ? (clinicalApplicationNames[snapshot.subtype]??conditions.reference?.[0]??'Outras aplicações clínicas')
      : (conditions[snapshot.condition]?.[0]??snapshot.condition);
    parts.push(['Quadro',quadro]);
  }
  if(snapshot.cognition && cognition[snapshot.cognition]) parts.push(['Perfil cognitivo',cognition[snapshot.cognition]]);
  if(snapshot.subtype && snapshot.condition!=='reference') {
    const label=(conditions[snapshot.condition]?.[2]??[]).find(([id])=>id===snapshot.subtype)?.[1];
    if(label) parts.push([conditions[snapshot.condition]?.[1]??'Apresentação',label]);
  }
  const named=(ids,map)=>[...ids].map(id=>map[id]).filter(Boolean);
  const sintomas=named(snapshot.targets,targets);
  if(sintomas.length) parts.push(['Sintomas e prioridades',sintomas.join('; ')]);
  const comportamentos=named(snapshot.behaviors,typeof bpsdClusters==='undefined'?{}:bpsdClusters);
  if(comportamentos.length) parts.push(['Outros comportamentos',comportamentos.join('; ')]);
  const vulnerabilidades=named(snapshot.risks,risks);
  if(vulnerabilidades.length) parts.push(['Vulnerabilidades',vulnerabilidades.join('; ')]);
  const contexto=named(snapshot.safety,safety);
  if(contexto.length) parts.push(['Contexto de segurança',contexto.join('; ')]);
  if(snapshot.cognitiveReview) {
    const label=cognitiveReviewChoices.find(([id])=>id===snapshot.cognitiveReview)?.[1];
    if(label) parts.push(['Anticolinesterásico',label]);
  }
  if(snapshot.sus) parts.push(['Acesso','Priorizar SUS em empates']);
  const tentativas=(typeof priorTrialList==='function'?priorTrialList(snapshot):[...snapshot.priorTrials].sort())
    .map(id=>drugs[id]?.name??id).filter(Boolean);
  if(tentativas.length) parts.push(['Tentativas prévias',tentativas.join(', ')]);
  return parts;
}

function scenarioAlertContext(scenario) {
  const activeBehaviors=new Set(scenario?.condition==='bpsd'?[scenario.subtype,...(scenario.behaviors??[])]:[]);
  return {
    activePsychosis:activeBehaviors.has('psychosis'),
    activeAgitation:activeBehaviors.has('agitation')&&(scenario.safety?.has('persistent')||scenario.safety?.has('severe')),
  };
}

function drugScenarioAlerts(id,scenario) {
  if(!drugs[id] || !hasActiveScenario(scenario)) return [];
  const snapshot=cloneScenarioState(scenario);
  const messages=[];
  if(typeof clinicalProfiles!=='undefined' && clinicalProfiles[id] && typeof clinicalProfileNotices==='function') {
    messages.push(...clinicalProfileNotices(id,snapshot));
  }
  messages.push(...medicationExclusions(id,snapshot.cognition,snapshot.risks,scenarioAlertContext(snapshot)).map(item=>item.reason));
  messages.push(...medicationPrecautions(id,snapshot.risks,snapshot.cognition));
  if(snapshot.condition && snapshot.cognition && (snapshot.condition==='cognitive' ? (!cognitiveNeedsStage(snapshot.cognition)||snapshot.subtype) : snapshot.subtype)) {
    if(snapshot.condition==='reference' && typeof clinicalReferencePlan==='function') {
      const plan=clinicalReferencePlan(snapshot);
      const excluded=plan.excluded.find(item=>item.id===id);
      if(excluded) messages.push(...excluded.reasons);
    } else if(typeof clinicalPlan==='function') {
      const plan=clinicalPlan(snapshot);
      const option=plan.options.find(item=>item.id===id);
      if(option?.flags?.length) messages.push(...option.flags);
      const excluded=plan.excluded.find(([drugId])=>drugId===id);
      if(excluded) messages.push(excluded[1]);
    }
  }
  return [...new Set(messages.filter(Boolean))];
}

function associationContextsForDrug(id) {
  if(!drugs[id] || typeof associationContexts==='undefined' || typeof associationBaseIds!=='function') return [];
  return Object.keys(associationContexts).filter(context=>associationBaseIds(context).includes(id));
}

function preferredAssociationContext(id,scenario) {
  const supported=associationContextsForDrug(id);
  if(!supported.length) return '';
  const mapped={
    depression:scenario?.subtype==='psychotic'?'psychoticDepression':'unipolar',
    anxiety:'anxiety',
    sleep:'insomnia',
    bpsd:'bpsd',
    bipolar:{depressed:'bipolar1',depressed2:'bipolar2',mania:'mania',maintenance:'maintenance'}[scenario?.subtype],
  }[scenario?.condition];
  if(mapped && supported.includes(mapped)) return mapped;
  if(supported.includes('unipolar')) return 'unipolar';
  return supported[0];
}

function switchSupported(id) {
  return Boolean(id && typeof switchGuideModeForDrug==='function' && switchGuideModeForDrug(id));
}

function optionAttention(item) {
  const flags=item?.flags??[];
  const pending=(item?.details??[]).flatMap(detail=>detail.pending??[]);
  return [...flags,...pending];
}

function optionRationale(item) {
  if(item?.details?.length) return item.details.map(detail=>`${detail.target}: ${detail.reason}`).join(' ');
  return item?.reason??'';
}

function buildClinicalSummary(state,plan) {
  const snapshot=cloneScenarioState(state);
  const lines=['PsicoGeriatria — resumo do cenário clínico',''];
  const parts=scenarioContextParts(snapshot);
  if(!parts.length) lines.push('Nenhum cenário selecionado.');
  for(const [label,value] of parts) lines.push(`${label}: ${value}`);
  lines.push('');

  const resolved=plan ?? (
    snapshot.condition==='reference' && !snapshot.safety.has('crisis') && typeof clinicalReferencePlan==='function'
      ? clinicalReferencePlan(snapshot)
      : (typeof clinicalPlan==='function' ? clinicalPlan(snapshot) : null)
  );

  if(resolved?.title) {
    lines.push(`Leitura do cenário: ${resolved.title}`);
    if(resolved.text) lines.push(resolved.text);
    lines.push('');
  } else if(resolved?.notice) {
    lines.push(resolved.notice);
    lines.push('');
  }

  const options=[];
  if(resolved?.combinations?.length) {
    for(const item of resolved.combinations) {
      options.push({
        name:item.name,
        rationale:item.reason,
        attention:[item.caution].filter(Boolean),
      });
    }
  }
  if(resolved?.options?.length) {
    for(const item of resolved.options) {
      options.push({
        name:drugs[item.id]?.name??item.id,
        rationale:optionRationale(item),
        attention:optionAttention(item),
      });
    }
  }
  if(resolved?.rescue?.length) {
    for(const item of resolved.rescue) {
      options.push({
        name:`${drugs[item.id]?.name??item.id} (${item.badge??'Após tentativas prévias'})`,
        rationale:optionRationale(item),
        attention:optionAttention(item),
      });
    }
  }
  if(resolved?.rows?.length) {
    for(const {id,row} of resolved.rows) {
      options.push({
        name:drugs[id]?.name??id,
        rationale:`${row.label}. ${row.detail}`,
        attention:[],
      });
    }
  }

  if(options.length) {
    lines.push('Principais opções discutidas:');
    options.forEach((item,index)=>{
      lines.push(`${index+1}. ${item.name}${item.rationale?` — ${item.rationale}`:''}`);
      if(item.attention.length) lines.push(`   Pontos de atenção: ${item.attention.join('; ')}`);
    });
  } else {
    lines.push('Principais opções discutidas: nenhuma opção listada com os dados atuais.');
  }

  if(resolved?.excluded?.length) {
    lines.push('');
    lines.push('Opções afastadas pelos riscos ou critérios informados:');
    for(const entry of resolved.excluded) {
      if(Array.isArray(entry)) lines.push(`- ${drugs[entry[0]]?.name??entry[0]}: ${entry[1]}`);
      else lines.push(`- ${drugs[entry.id]?.name??entry.id}: ${(entry.reasons??[]).join(' ')}`);
    }
  }

  lines.push('');
  lines.push(CLINICAL_SUMMARY_DISCLAIMER);
  return lines.join('\n').replace(/\n{3,}/g,'\n\n').trim()+'\n';
}

function patientContextBannerHTML(id,scenario) {
  if(!hasActiveScenario(scenario)) return '';
  const parts=scenarioContextParts(scenario);
  const alerts=drugScenarioAlerts(id,scenario);
  return `<section class="patient-context-banner" aria-label="Contexto ativo do cenário">
    <p class="eyebrow">CONTEXTO ATIVO DO CENÁRIO</p>
    <dl class="patient-context-list">${parts.map(([label,value])=>`<div><dt>${escapeScenarioHTML(label)}</dt><dd>${escapeScenarioHTML(value)}</dd></div>`).join('')}</dl>
    <div class="action-links patient-context-actions">
      <button type="button" class="button outline" data-return-cenario>Voltar ao cenário</button>
      <button type="button" class="button outline" data-clear-context>Limpar contexto</button>
    </div>
    ${alerts.length?`<div class="patient-context-alerts"><strong>Alertas deste medicamento no cenário ativo</strong><ul>${alerts.map(message=>`<li>${escapeScenarioHTML(message)}</li>`).join('')}</ul></div>`:'<p class="hint">Nenhum alerta adicional das regras cadastradas foi disparado para este medicamento no cenário ativo.</p>'}
  </section>`;
}

function drugQuickActionsHTML(id) {
  const actions=[];
  if(switchSupported(id)) {
    const mode=switchGuideModeForDrug(id);
    const label=mode==='mood'?'Abrir em Trocas':'Planejar troca a partir deste medicamento';
    actions.push(`<button type="button" class="button outline" data-switch-drug="${escapeScenarioHTML(id)}">${label}</button>`);
  }
  if(associationContextsForDrug(id).length) {
    actions.push(`<button type="button" class="button outline" data-assoc-drug="${escapeScenarioHTML(id)}">Abrir em Associações</button>`);
  }
  actions.push(`<button type="button" class="button outline" data-check-interactions="${escapeScenarioHTML(id)}">Checar interações com este fármaco</button>`);
  return actions.length?`<div class="drug-quick-actions" aria-label="Atalhos da ficha"><p class="eyebrow">ATALHOS</p><div class="action-links">${actions.join('')}</div></div>`:'';
}

function resultsBarHTML() {
  return '';
}
