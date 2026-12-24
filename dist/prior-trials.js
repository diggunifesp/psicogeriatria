const PRIOR_TRIAL_NEVER_UNLOCK = new Set([
  'alprazolam','bromazepam','clobazam','diazepam','flurazepam','lorazepam','midazolam',
  'zopiclone','paroxetine','clomipramine','imipramine','chlorpromazine','levomepromazine',
]);

const PRIOR_TRIAL_CLASS_LABELS = {
  ssri:'ISRS', snri:'IRSN', tca:'tricíclicos', maoi:'IMAO', atypical:'antidepressivos de outro mecanismo',
  mood:'estabilizadores do humor', ap2:'antipsicóticos de segunda geração', ap1:'antipsicóticos de primeira geração',
};

const PRIOR_TRIAL_QUICK = {
  depression:['sertraline','escitalopram','fluoxetine','duloxetine','venlafaxine','mirtazapine','bupropion','vortioxetine'],
  anxiety:['sertraline','escitalopram','duloxetine','venlafaxine','buspirone','fluoxetine'],
  bipolar:['lithium','lamotrigine','valproate','quetiapine','lurasidone','olanzapine'],
  sleep:['trazodone','mirtazapine','lemborexant','melatonin','doxepinLow','zolpidem'],
  bpsd:['risperidone','quetiapine','citalopram','sertraline','trazodone','brexpiprazole'],
  cognitive:['donepezil','rivastigmine','galantamine','memantine'],
};

const PRIOR_TRIAL_RESCUE = {
  depression:[
    {id:'desvenlafaxine',min:1,reason:'IRSN com menos interações por CYP2D6. Alternativa após tentativas prévias de antidepressivo.',badge:'Após tentativas prévias'},
    {id:'agomelatine',min:1,reason:'Perfil relativamente neutro em peso e sono. Monitorar transaminases; a hepatopatia permanece critério de exclusão.',badge:'Após tentativas prévias'},
    {id:'vilazodone',min:1,reason:'Opção serotoninérgica alternativa. A experiência geriátrica ainda é mais limitada.',badge:'Após tentativas prévias'},
    {id:'fluvoxamine',min:2,reason:'Alternativa após duas ou mais tentativas antidepressivas. Atenção explícita a fortes interações por CYP1A2 e CYP2C19.',badge:'2ª/3ª linha'},
    {id:'tranylcypromine',min:3,reason:'IMAO irreversível para discussão especializada após três ou mais antidepressivos prévios. Exige washout, restrição de tiramina e vigilância de síndrome serotoninérgica e hipertensão.',badge:'2ª/3ª linha'},
    {id:'esketamine',min:3,reason:'Escetamina intranasal para discussão especializada após múltiplas tentativas, quando os critérios e o protocolo do serviço permitirem. A bula brasileira desaconselha o uso a partir de 65 anos.',badge:'2ª/3ª linha'},
  ],
  anxiety:[
    {id:'desvenlafaxine',min:1,reason:'IRSN alternativo após tentativas prévias em ansiedade persistente. Menos interações por CYP2D6 que a venlafaxina.',badge:'Após tentativas prévias'},
    {id:'vilazodone',min:1,reason:'Alternativa serotoninérgica selecionada, em uso off-label na ansiedade. Experiência geriátrica mais limitada.',badge:'Após tentativas prévias'},
    {id:'agomelatine',min:1,reason:'Há evidência em TAG. Monitorar função hepática; a hepatopatia permanece critério de exclusão.',badge:'Após tentativas prévias'},
    {id:'fluvoxamine',min:1,reason:'Pode ser discutida após falha prévia ou componente obsessivo. Atenção a interações por CYP1A2 e CYP2C19.',badge:'Após tentativas prévias'},
  ],
  bipolar:[
    {id:'oxcarbazepine',min:1,reason:'Alternativa à carbamazepina com menos interações. Monitorar sódio e hiponatremia. A evidência não substitui estabilizadores de primeira linha.',badge:'Após tentativas prévias'},
    {id:'olanzapine',min:1,reason:'Monoterapia ou manejo selecionado no transtorno bipolar. Pondere risco metabólico e carga anticolinérgica.',badge:'Após tentativas prévias'},
    {id:'paliperidone',min:1,reason:'Antipsicótico para cenários bipolares selecionados. Rever função renal, QT e efeitos extrapiramidais.',badge:'2ª/3ª linha'},
    {id:'amisulpride',min:1,reason:'Antipsicótico benzamídico em cenário selecionado. Função renal e QT condicionam a escolha.',badge:'2ª/3ª linha'},
    {id:'ziprasidone',min:1,reason:'Opção em mania selecionada. O risco de QT limita o uso na geriatria.',badge:'2ª/3ª linha'},
  ],
};

function priorTrialIds(value) {
  if(!value) return [];
  if(Array.isArray(value)) return value;
  if(typeof value==='string') return value.split(',').map(item=>item.trim()).filter(Boolean);
  if(typeof value[Symbol.iterator]==='function') return [...value];
  return [];
}

function normalizePriorTrials(value) {
  return new Set(priorTrialIds(value).filter(id=>typeof id==='string' && drugs[id]));
}

function priorTrialList(state) {
  return [...normalizePriorTrials(state?.priorTrials)].sort((a,b)=>drugs[a].name.localeCompare(drugs[b].name,'pt-BR'));
}

function priorTrialNames(state) {
  return priorTrialList(state).map(id=>drugs[id].name);
}

function priorTrialClassKey(id) {
  return drugs[id]?.category??'';
}

function priorTrialQuickIds(condition) {
  return (PRIOR_TRIAL_QUICK[condition]??[]).filter(id=>drugs[id]);
}

function priorTrialSearch(query, selected=new Set()) {
  const normalize=(value)=>String(value??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
  const needle=normalize(query);
  return Object.keys(drugs)
    .filter(id=>!selected.has(id))
    .filter(id=>!needle || normalize(`${drugs[id].name} ${drugs[id].group} ${id}`).includes(needle))
    .sort((a,b)=>drugs[a].name.localeCompare(drugs[b].name,'pt-BR'));
}

function countPriorByClass(trials) {
  const counts=new Map();
  for(const id of trials) {
    const key=priorTrialClassKey(id);
    if(!key) continue;
    counts.set(key,(counts.get(key)??0)+1);
  }
  return counts;
}

function relevantPriorCount(condition, trials) {
  if(['depression','anxiety'].includes(condition)) return trials.filter(id=>typeof isAntidepressant==='function' && isAntidepressant(id)).length;
  if(condition==='bipolar') return trials.filter(id=>drugs[id]?.category==='mood' || (typeof isAntipsychotic==='function' && isAntipsychotic(id))).length;
  return trials.length;
}

function rescueAllowed(id, state, context) {
  if(!drugs[id] || PRIOR_TRIAL_NEVER_UNLOCK.has(id)) return false;
  if(['bpsd','sleep','cognitive'].includes(state.condition) && PRIOR_TRIAL_NEVER_UNLOCK.has(id)) return false;
  const decisions=medicationExclusions(id,state.cognition,state.risks,context);
  return !decisions.length;
}

function makeRescueOption(entry, state) {
  const item={id:entry.id,reason:entry.reason,tier:2,details:[],adjust:0,flags:[entry.badge],benefits:[],rescue:true,badge:entry.badge};
  item.flags.push(...medicationPrecautions(entry.id,state.risks,state.cognition));
  if(entry.id==='fluvoxamine') item.flags.push('Fortes interações CYP1A2/2C19');
  if(entry.id==='agomelatine') item.flags.push('Monitorar transaminases');
  if(entry.id==='tranylcypromine') item.flags.push('Washout, tiramina e risco serotoninérgico/hipertensivo');
  if(entry.id==='oxcarbazepine') item.flags.push('Monitorar sódio');
  if(entry.id==='olanzapine') item.flags.push('Risco metabólico e anticolinérgico');
  if(entry.id==='esketamine') item.flags.push('Bula desaconselha a partir de 65 anos');
  return item;
}

function applyPriorTrials(plan, state, context={}) {
  const trials=normalizePriorTrials(state?.priorTrials);
  plan.priorTrials=[...trials];
  plan.rescue=plan.rescue??[];
  plan.priorNote='';
  plan.augmentationHint=null;
  if(!trials.size || !plan) return plan;

  const names=priorTrialNames({priorTrials:trials});
  plan.priorNote=`Excluídos por uso prévio: ${names.join(', ')}`;

  const kept=[];
  for(const item of plan.options) {
    if(trials.has(item.id)) continue;
    kept.push(item);
  }
  plan.options=kept;

  if(plan.combinations?.length) {
    plan.combinations=plan.combinations.filter(item=>!(item.ids??[]).some(id=>trials.has(id)));
  }

  const classCounts=countPriorByClass(trials);
  const switched=[];
  for(const [category,count] of classCounts) {
    if(count<2) continue;
    const label=PRIOR_TRIAL_CLASS_LABELS[category]??categories[category]??category;
    switched.push(label);
    for(const item of plan.options) {
      if(priorTrialClassKey(item.id)===category) {
        item.tier=Math.max(item.tier,2);
        item.adjust-=4;
        item.flags.push('Mesma classe de tentativas prévias');
      } else {
        item.adjust+=2;
      }
    }
  }
  if(switched.length) {
    plan.notes.unshift(`Após tentativas com ${switched.join(' e ')}, priorizar troca de classe/mecanismo antes de insistir na mesma classe.`);
  }

  const conservative=['bpsd','sleep','cognitive'].includes(state.condition);
  const relevant=relevantPriorCount(state.condition, [...trials]);
  const catalog=PRIOR_TRIAL_RESCUE[state.condition]??[];
  if(!conservative && relevant>=1) {
    const present=new Set(plan.options.map(item=>item.id));
    for(const entry of catalog) {
      if(relevant<entry.min) continue;
      if(trials.has(entry.id) || present.has(entry.id)) continue;
      if(!rescueAllowed(entry.id,state,context)) continue;
      plan.rescue.push(makeRescueOption(entry,state));
      present.add(entry.id);
    }
  }

  if(state.condition==='depression' && relevant>=3 && !['unclear'].includes(state.subtype)) {
    plan.augmentationHint={
      text:'Após três ou mais antidepressivos prévios, considere potencialização em Associações (lítio, aripiprazol, bupropiona, mirtazapina) ou escetamina intranasal quando os critérios permitirem.',
      href:'#associacoes',
    };
    plan.notes.push(plan.augmentationHint.text);
  }

  if(conservative && !plan.options.length) {
    plan.notes.push('As opções farmacológicas deste cenário ficaram esgotadas após as tentativas prévias e os riscos informados. Reavalie causas não farmacológicas e discuta revisão especializada, sem recorrer a benzodiazepínicos, paroxetina, tricíclicos de alta carga anticolinérgica ou antipsicóticos de primeira geração de alto risco extrapiramidal.');
  }

  return plan;
}
