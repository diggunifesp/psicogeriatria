const isDementia = (id) => Boolean(id) && !['preserved','mci'].includes(id);
const isLewy = (id) => ['lewy','parkinson'].includes(id);

const cognitiveNotes = {
  preserved:'Rastreie história de mania/hipomania e revise medicações, comorbidades e risco de quedas.',
  mci:'No comprometimento cognitivo leve, caracterize o episódio sindrômico e revise carga anticolinérgica, sedação e função basal.',
  alzheimer:'No Alzheimer, diferencie depressão de apatia e avalie dor, desconforto, ambiente e sobrecarga de cuidado.',
  vascular:'Na demência vascular ou mista, revise risco cerebrovascular, ortostase e uso de antitrombóticos.',
  lewy:'Em corpos de Lewy, flutuação, disautonomia e sensibilidade a antipsicóticos podem alterar a decisão. Evite bloqueadores dopaminérgicos potentes.',
  parkinson:'Na demência da doença de Parkinson, revise fármacos dopaminérgicos em conjunto com a equipe, além de marcha, ortostase e risco motor.',
  ftd:'Na demência frontotemporal, diferencie apatia, compulsões e desinibição de um episódio afetivo. A evidência farmacológica específica é limitada.',
  unknown:'Com subtipo incerto, investigue flutuações, parkinsonismo, alucinações visuais e comportamento do sono REM antes de discutir antipsicótico.',
};

const pendingCriteria = (item) => item.details.length>0 && item.details.every(detail=>detail.pending.length>0);

function clinicalPlan(state) {
  const {condition, cognition: cog, subtype, targets: t, risks: r, safety: s} = state;
  const dementia = isDementia(cog);
  const lewy = isLewy(cog);
  const plan = {title:'',text:'',kind:'info',options:[],combinations:[],notes:[],refs:[],excluded:[],rescue:[],priorNote:'',augmentationHint:null};
  const banner = (title,text,kind='info') => Object.assign(plan,{title,text,kind});
  const option = (id,reason,tier=0,{target,apUse,pending=[]}={}) => {
    const existing=plan.options.find(item=>item.id===id);
    const details=target?[{target,reason,pending}]:[];
    if(existing){
      existing.details.push(...details);
      existing.tier=Math.min(existing.tier,tier);
      if(apUse) existing.apUse=apUse;
    } else plan.options.push({id,reason,tier,apUse,details,adjust:0,flags:[],benefits:[]});
  };
  const combination = (name,ids,reason,evidence,caution,refs=[]) => plan.combinations.push({name,ids,reason,evidence,caution,refs});
  const note = (text) => plan.notes.push(text);
  const cite = (...ids) => plan.refs.push(...ids);

  if (s.has('crisis')) {
    cite('nice','beers','dep');
    cite('samu');
    banner('Avaliação imediata','Risco imediato exige atendimento urgente e proteção do paciente e das pessoas ao redor. Havendo perigo atual, acione a emergência local ou o SAMU 192.','danger');
    return plan;
  }
  const needsSubtype = condition==='cognitive' ? cognitiveNeedsStage(cog) : true;
  if (!condition || !cog || (needsSubtype && !subtype)) {
    banner('Preencha o cenário',condition==='cognitive'
      ? 'Selecione o perfil cognitivo e, quando aplicável, o estágio da demência.'
      : 'Escolha o quadro principal, o perfil cognitivo e a apresentação clínica para ver a discussão terapêutica.');
    return plan;
  }
  if (condition!=='cognitive') note(cognitiveNotes[cog]);
  cite('beers');
  if (dementia) cite('nice');

  if ((s.has('bipolar')||r.has('mania')) && ['depression','anxiety'].includes(condition)) {
    banner('Reavaliar o diagnóstico afetivo','História de mania ou hipomania muda a estratégia. Avalie a fase bipolar e evite antidepressivo em monoterapia no transtorno bipolar I.','warn');
    cite('bipolar');
    return plan;
  }

  switch(condition) {
    case 'depression':
      cite('dep','canmat','hazzard');
      if (subtype === 'psychotic') {
        banner('Iniciar a discussão de tratamento combinado','Uma primeira apresentação de depressão psicótica já pode exigir farmacoterapia. Avalie rapidamente gravidade, risco suicida, hidratação e ingestão, catatonia, causas clínicas e necessidade de internação; isso não impede que as opções farmacológicas sejam mostradas.','warn');
        combination('Sertralina + olanzapina',['sertraline','olanzapine'],
          'Associação com evidência direta na depressão maior com sintomas psicóticos, inclusive em participantes idosos.',
          'No STOP-PD, a combinação foi superior à olanzapina isolada; o ensaio incluiu 142 participantes geriátricos. A dose e a titulação do estudo não devem ser copiadas automaticamente para uma pessoa idosa frágil.',
          'Peso, circunferência abdominal, glicemia, lipídios, ortostase, sedação, quedas e sintomas extrapiramidais.', ['stopPd','stopPd2','niceDep']);
        combination('Fluoxetina + olanzapina',['fluoxetine','olanzapine'],
          'Alternativa combinada para discussão especializada quando o perfil de meia-vida, interações e risco metabólico for aceitável.',
          'O Maudsley destaca essa associação entre as combinações com melhor sinal de eficácia aguda em metanálise de depressão psicótica; a evidência geriátrica direta é menor que para sertralina + olanzapina.',
          'Meia-vida longa e interações da fluoxetina; ganho de peso, dislipidemia, hiperglicemia, sedação e ortostase da olanzapina.', ['maudsley','niceDep']);
        combination('Antidepressivo apropriado + quetiapina',['quetiapine'],
          'Estratégia prevista em diretriz quando a escolha do antidepressivo precisa ser individualizada pelas comorbidades e tratamentos prévios.',
          'O NICE recomenda considerar antidepressivo + antipsicótico e cita olanzapina ou quetiapina como exemplos. Não há um par único obrigatório para todas as pessoas.',
          'Sedação, hipotensão ortostática, quedas, alterações metabólicas e QT; revisar também as interações do antidepressivo escolhido.', ['niceDep']);
        note('Se a pessoa não aceitar o antipsicótico, o NICE orienta tratar com antidepressivo isolado e manter monitorização estreita de delírios, alucinações e conteúdo incomum do pensamento.');
        note('Eletroconvulsoterapia permanece uma alternativa especialmente quando é necessária resposta rápida, há catatonia, recusa alimentar, risco elevado ou falha/intolerância à farmacoterapia.');
        note('Após remissão, a duração do antipsicótico deve ser revista com o serviço especializado; a continuação reduz recaída em parte dos pacientes, mas precisa ser equilibrada com o risco metabólico e funcional.');
        cite('niceDep','stopPd','stopPd2','maudsley');
      } else if (subtype === 'resistant') {
        cite('optimum','maudsley');
        banner('Revise a indicação e as tentativas anteriores','Confirme diagnóstico, adesão, dose, tempo e tolerabilidade. Considere troca quando o benefício foi ausente ou houve intolerância. Resposta parcial pode justificar potencialização com alvo definido.','warn');
        if(dementia) {
          note('O cenário inclui demência. A indicação independente e a extrapolação da evidência exigem avaliação especializada, sobretudo para antipsicóticos.');
        } else {
          option('aripiprazole','Potencialização de antidepressivo tolerado, estudada diretamente em idosos no OPTIMUM.');
          option('brexpiprazole','Potencialização prevista na bula brasileira consultada. Evidência geriátrica direta mais limitada.',1);
          option('lithium','Potencialização especializada com monitorização renal, tireoidiana e de litemia.',1);
          option('esketamine','Referência para discussão especializada em depressão resistente. A bula brasileira desaconselha o uso a partir de 65 anos.',2);
          cite('brexBr','spravato');
        }
      } else if (subtype === 'unclear') {
        banner('Caracterize os sintomas antes da escolha','Avalie duração, prejuízo funcional, ideação suicida, luto, apatia, doença clínica e efeitos de medicamentos.');
        note(dementia ? 'Na depressão leve a moderada com demência leve a moderada, o NICE sugere intervenções psicológicas e orienta a não oferecer antidepressivos de rotina, salvo indicação por problema mental grave preexistente.' : 'Considere intervenções psicossociais, psicoterapia e seguimento conforme duração, gravidade e preferência.');
      } else {
        banner(dementia ? 'Confirme a indicação do antidepressivo' : 'Compare os efeitos que importam neste cenário',
          dementia ? 'As opções abaixo servem à discussão quando há indicação independente. Em demência leve a moderada com depressão leve a moderada, priorize intervenções psicológicas.' :
          'Com o episódio depressivo avaliado, sintomas associados ajudam a escolher entre opções plausíveis. O radar mostra o perfil de efeitos de cada fármaco.',dementia ? 'warn' : 'info');
        option('sertraline','Opção para depressão com pouca sedação típica. Também pode ser pertinente se há ansiedade associada.');
        option('escitalopram','Opção para depressão e ansiedade quando QT, eletrólitos e interações permitem.');
        option('bupropion','Perfil ativador. Pode ser pertinente com baixa energia e pouca necessidade de sedação.',dementia ? 1 : 0);
        option('duloxetine','Pode tratar depressão e dor neuropática quando há indicação para ambas.',dementia ? 1 : 0);
        option('mirtazapine','Pode ser útil se insônia ou baixa ingestão acompanham a depressão. Pondere sonolência e quedas.');
        option('fluoxetine','Opção com acesso no SUS. A meia-vida longa e as interações pesam na geriatria.',1);
        option('venlafaxine','Alternativa se pressão e tolerância permitem. Considere o risco de retirada.',1);
        option('vortioxetine','Alternativa para depressão unipolar. Avalie náusea, custo, interações e acesso.',1);
        if(t.has('pain')){
          cite('pain');
          if(cog==='preserved'){
            option('amitriptyline','Alternativa selecionada com ação em dor neuropática e atividade antidepressiva. Pondere carga anticolinérgica, condução cardíaca, ortostase e quedas. A dose usada para dor pode ser insuficiente para tratar depressão.',2);
            option('nortriptyline','Alternativa tricíclica selecionada. Menos anticolinérgica que amitriptilina, mas com risco clínico persistente. O suporte para dor neuropática é menos robusto. Distinga alvo analgésico e dose antidepressiva.',2);
          }
        }
        if(t.has('appetite')) cite('mirt');
        if(t.has('fatigue')) note('Investigue anemia, distúrbios do sono, condições clínicas e medicamentos que possam explicar a fadiga.');
        note('Acompanhe resposta, tolerabilidade e função com metas concretas. Psicoterapia pode compor o plano conforme gravidade e preferência.');
      }
      break;
    case 'anxiety':
      cite('anxiety');
      if (subtype === 'unclear' || dementia) {
        banner('Investigue o que sustenta a ansiedade','Revise início e curso, dor, dispneia, abstinência, medicamentos e sintomas afetivos. Na demência, considere adaptação ambiental e intervenções com o cuidador.');
      } else {
        banner('Transtorno de ansiedade generalizada','Discuta terapia cognitivo-comportamental e, quando houver indicação de farmacoterapia, opções com menor carga sedativa.');
        option('sertraline','ISRS com baixa sedação típica. Náusea ou diarreia inicialmente podem limitar uso.');
        option('escitalopram','ISRS com evidência em ansiedade generalizada. Pondere QT e hiponatremia.');
        option('duloxetine','Opção em ansiedade generalizada, também pertinente se houver dor neuropática.',0);
        option('venlafaxine','Alternativa quando sintomas, pressão e perfil de retirada permitem.',1);
        option('buspirone','Opção selecionada na ansiedade generalizada persistente, com início de ação gradual.',1);
        if(t.has('pain')) cite('pain');
      }
      note('Benzodiazepínicos aumentam riscos geriátricos, incluindo quedas e comprometimento cognitivo. Evite uso rotineiro para ansiedade.');
      break;
    case 'sleep':
      planSleep(state,{banner,option,note,cite});
      break;
    case 'bpsd':
      planBpsd(state,{banner,option,note,cite});
      break;
    case 'cognitive':
      plan.antiAmyloid=planCognitive(state,{banner,option,note,cite});
      break;
    case 'bipolar':
      cite('bipolar');
      if (subtype === 'mania') {
        banner('Mania ou episódio misto exige avaliação rápida','Avalie necessidade de internação, psicose, segurança e causas secundárias, sobretudo se for o primeiro episódio em idade avançada. As opções servem à revisão especializada.','danger');
        option('lithium','Opção antimaníaca em cenário selecionado, dependente de litemia, função renal, hidratação e interações.');
        option('valproate','Opção antimaníaca. Pondere função hepática, plaquetas, interações, sedação e marcha.');
        option('quetiapine','Opção em mania. Avalie hipotensão, sedação e risco metabólico, sobretudo se houver demência.',1);
      } else if (subtype === 'depressed2') {
        cite('dsm');
        banner('Depressão bipolar tipo II','Confirme história de hipomania sem episódio de mania e avalie sintomas mistos, trajetória e tolerabilidade.');
        option('quetiapine','Única opção de primeira linha na atualização CANMAT/ISBD para a fase depressiva do bipolar II. Considere ortostase e sedação.');
        option('lithium','Alternativa de segunda linha. Pondere função renal, interações e capacidade de monitorização.',1);
        option('lamotrigine','Alternativa de segunda linha. A titulação é gradual e depende das medicações concomitantes.',1);
        note('Em depressão bipolar II não mista, sertralina e venlafaxina constam como opções de segunda linha para contextos selecionados. Discuta risco de virada.');
      } else {
        banner(subtype === 'depressed' ? 'A fase depressiva orienta a escolha' : 'Combine prevenção de recaídas e tolerabilidade',
          'A evidência em idosos é mais limitada. Considere curso longitudinal, função renal, interações, capacidade de monitorização e tratamento prévio.');
        option('lithium','Opção a discutir quando monitorização, função renal e perfil de interações permitem.');
        option('lamotrigine','Opção em depressão bipolar ou prevenção de recorrência depressiva, com titulação gradual.');
        option('quetiapine','Opção no transtorno bipolar. Pondere sedação, ortostase, risco metabólico e efeitos motores.');
        if (subtype === 'depressed') option('lurasidone','Opção na depressão bipolar I, com atenção a acatisia, função renal/hepática e interações de CYP3A4.');
        if (subtype === 'maintenance') option('valproate','Alternativa na manutenção conforme polo predominante, resposta anterior e tolerabilidade.',1);
      }
      note('Evite antidepressivo em monoterapia no transtorno bipolar I. A necessidade de antipsicótico em demência requer avaliação individual e revisão de risco.');
      break;
  }

  const activeBehaviors=new Set(condition==='bpsd'?[subtype,...(state.behaviors??[])]:[]);
  plan.options=plan.options.filter(item=>{
    const decisions=medicationExclusions(item.id,cog,r,{
      apUse:item.apUse,activePsychosis:activeBehaviors.has('psychosis'),
      activeAgitation:activeBehaviors.has('agitation')&&(s.has('persistent')||s.has('severe')),
    });
    if (!decisions.length) return true;
    cite(...decisions.flatMap(reason=>reason.refs));
    plan.excluded.push([item.id,decisions.map(reason=>reason.reason).join(' ')]);
    return false;
  });
  if(r.has('poly')) note('Faça reconciliação medicamentosa, incluindo interações, carga sedativa e duplicidade.');
  if(r.has('qt')) note('Revise o ECG, potássio, magnésio e todos os fármacos que prolongam QT.');
  if(r.has('sodium')||r.has('sodiumActive')) {
    note('Caracterize hiponatremia atual ou prévia e planeje controle do sódio. ISRS e IRSN podem agravar esse risco.');
    cite('siadh','maudsley');
  }

  for (const item of plan.options) {
    const {id} = item;
    const drug = drugs[id];
    const [activating,sedation,appetite,analgesia,ortho,qt] = drug.profile ?? [];
    const caution = (label,weight) => {item.flags.push(label);item.adjust -= weight;};
    item.flags.push(...medicationPrecautions(id,r,cog));
    if (t.has('fatigue') && activating) {
      item.adjust += activating;
      item.benefits.push('Tendência à ativação');
    }
    if (t.has('pain') && analgesia) {
      item.adjust += 3;
      item.benefits.push('Ação na dor neuropática');
    }
    if (t.has('daytime') && sedation) caution('Sonolência diurna',sedation);
    if (t.has('insomnia') && activating >= 2) caution('Pode agravar insônia',2);
    if (t.has('insomnia') && id==='mirtazapine') {
      item.adjust += 2;
      item.benefits.push('Sedação pode favorecer o sono');
    }
    if (t.has('appetite') && id==='mirtazapine') {
      item.adjust += 3;
      item.benefits.push('Pode aumentar o apetite');
    }
    if (t.has('appetite') && ['bupropion','modafinil','lisdexamfetamine'].includes(id)) caution('Pode reduzir apetite',2);
    if (t.has('anxiety') && ['modafinil','lisdexamfetamine'].includes(id)) caution('Pode agravar ansiedade',2);
    if (t.has('hyperphagia') && (appetite >= 2 || id==='valproate')) caution('Ganho de peso',2);
    if (t.has('anxiety') && drug.group==='ISRS' && ['depression','anxiety'].includes(condition)) item.adjust += 2;
    if (r.has('falls') && (sedation || ortho || ['IRSN','ISRS'].includes(drug.group) || ['valproate','lithium','lamotrigine','clozapine','lemborexant','melatonin'].includes(id))) caution('Risco de quedas', Math.max(1,sedation||0,ortho||0));
    if (r.has('qt') && (qt || id==='clozapine')) item.adjust -= 2;
    if ((r.has('sodium')||r.has('sodiumActive')) && (['IRSN','ISRS'].includes(drug.group) || id==='mirtazapine' || id==='lithium')) caution('Rever sódio',3);
    if (r.has('bleeding') && (['IRSN','ISRS'].includes(drug.group) || id==='valproate')) caution('Risco de sangramento',2);
    if ((r.has('stroke') || cog==='vascular') && isAntipsychotic(id)) item.adjust -= 4;
    if (r.has('poly') && ['fluoxetine','bupropion','lithium','clozapine','lemborexant','modafinil','lisdexamfetamine'].includes(id)) caution('Rever interações',2);
    if (lewy && isAntipsychotic(id)) caution('Sensibilidade a antipsicóticos',3);
  }
  const susSort = ({id}) => {
    const d = drugs[id];
    if(!d.sus || id==='bupropion') return 0;
    if(d.restricted) return condition==='bipolar' && ['quetiapine','lamotrigine'].includes(id) ? 1 : 0;
    return 2;
  };
  plan.options.sort((a,b)=>Number(pendingCriteria(a))-Number(pendingCriteria(b)) || a.tier-b.tier || b.adjust-a.adjust || (state.sus ? susSort(b)-susSort(a) : 0));
  if (typeof applyPriorTrials==='function') {
    applyPriorTrials(plan,state,{
      activePsychosis:activeBehaviors.has('psychosis'),
      activeAgitation:activeBehaviors.has('agitation')&&(s.has('persistent')||s.has('severe')),
    });
    plan.options.sort((a,b)=>Number(pendingCriteria(a))-Number(pendingCriteria(b)) || a.tier-b.tier || b.adjust-a.adjust || (state.sus ? susSort(b)-susSort(a) : 0));
  }
  if (condition==='bpsd' && dementia && !plan.options.length && !plan.excluded.length) {
    banner('Condutas para o comportamento selecionado','A evidência disponível para esse alvo e tipo de demência favorece intervenções dirigidas às causas e aos sintomas coexistentes.');
  }
  if (plan.excluded.length && !plan.options.length && !(plan.rescue??[]).length) note('As opções dos cartões foram retiradas pelos riscos informados. Reavalie os fatores reversíveis e discuta um plano individual com seguimento.');
  return plan;
}
