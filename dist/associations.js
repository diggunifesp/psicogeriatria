const associationContexts = {
  unipolar:'Depressão sem sintomas psicóticos', psychoticDepression:'Depressão com sintomas psicóticos',
  mania:'Transtorno bipolar · mania ou episódio misto',
  bipolar1:'Transtorno bipolar I · depressão', bipolar2:'Transtorno bipolar II · depressão',
  maintenance:'Transtorno bipolar I · manutenção', anxiety:'Ansiedade', insomnia:'Insônia',
  bpsd:'Sintomas comportamentais na demência', psychosis:'Transtorno psicótico',
};
const combinationStages = {
  partial:'Melhora parcial e boa tolerância', absent:'Sem melhora, com boa tolerância',
  intolerant:'Efeitos adversos limitantes', review:'Tratamento iniciado ou ainda em avaliação',
  severe:'Quadro grave ou episódio agudo', stable:'Resposta satisfatória / manutenção',
};
const associationAdequacy = {
  yes:'Tentativa adequada ou limite de tolerância confirmados',
  no:'Ainda é possível otimizar dose, duração ou adesão', unknown:'Preciso confirmar a adequação da tentativa',
};
const associationBipolarHistory = {
  mixed:'Sintomas mistos atuais', rapid:'Ciclagem rápida recente',
  switch:'Mania ou hipomania induzida por antidepressivo',
};
function associationBaseIds(context) {
  const antidepressants=Object.keys(drugs).filter(isAntidepressant);
  if(context==='unipolar') return antidepressants;
  if(context==='psychoticDepression') return [...antidepressants,'olanzapine','quetiapine'];
  if(['mania','bipolar1','bipolar2','maintenance'].includes(context))
    return ['lithium','valproate','lamotrigine','quetiapine','lurasidone','aripiprazole','risperidone','olanzapine','carbamazepine'];
  return Object.keys(drugs);
}
function associationSusAccess(id,context) {
  const d=drugs[id];
  const refs=['rename','remume'];
  if(!d?.sus) return {
    status:'unlisted',label:'Indisponível via SUS',
    detail:'Não identificado na RENAME 2024 nem na REMUME SP 2026 consultadas. Verifique listas estaduais ou municipais específicas.',refs,
  };
  if(id==='bupropion') return {
    status:'restricted',label:'SUS · Restrito ao tabagismo',
    detail:'A via identificada é o programa de tabagismo. Essa dispensação não contempla a potencialização da depressão. Outras ofertas locais precisam ser verificadas.',
    refs:[...refs,'pcdtTabagismo'],
  };
  if(id==='sertraline') return {
    status:'local',label:'SUS · REMUME SP',
    detail:'Sertralina 50 mg consta para dispensação na rede municipal de São Paulo. Em outros municípios, confira a lista local e a apresentação.',refs,
  };
  if(id==='valproate') return {
    status:'listed',label:'SUS · Conforme formulação',
    detail:'Ácido valproico e valproato de sódio constam no componente básico. A oferta de divalproato e das formulações de liberação prolongada deve ser conferida separadamente na rede local.',refs,
  };
  if(['lamotrigine','quetiapine','olanzapine','risperidone'].includes(id)) {
    const bipolarI=['mania','bipolar1','maintenance'].includes(context);
    return {
      status:'restricted',label:bipolarI?'SUS · CEAF / bipolar I':'SUS · CEAF / conferir indicação',
      detail:bipolarI
        ? 'Previsto no Componente Especializado da Assistência Farmacêutica para transtorno bipolar I, conforme a fase, os critérios do PCDT e a apresentação. Confira o fluxo estadual de dispensação.'
        : 'Consta no Componente Especializado da Assistência Farmacêutica para indicações específicas, como transtorno bipolar I. Essa listagem não assegura dispensação para a indicação selecionada. Confira o protocolo e a rede local.',
      refs:[...refs,'pcdtBipolarSus'],
    };
  }
  return {status:d.restricted?'restricted':'listed',label:d.sus[0],detail:d.sus[1]+' Confira a apresentação e a disponibilidade na unidade.',refs};
}
function associationAlerts({context,cog,ids,opioids}) {
  const alerts=interactionFindings(ids);
  if(opioids&&ids.some(isSedating)) alerts.unshift({kind:'warn',text:'Opioide ou outro depressor do SNC em uso com sedativos aumenta o risco de depressão respiratória. Reveja necessidade, apneia e fatores de risco.'});
  if(ids.length>=3) alerts.push({kind:'warn',text:'Três ou mais fármacos psicoativos aumentam a carga cumulativa de quedas, sedação e interações. Reveja a indicação de cada agente.'});
  if(isLewy(cog)&&ids.some(isAntipsychotic)) alerts.unshift({kind:'danger',text:'Em Lewy ou Parkinson, o antipsicótico em uso exige revisão especializada do risco motor e de reações graves antes de intensificar o esquema.'});
  if(['bipolar1','mania'].includes(context)&&ids.some(isAntidepressant)&&!ids.some(id=>moodCover.includes(id)))
    alerts.unshift({kind:'danger',text:'Há antidepressivo sem cobertura do humor identificada. Reavalie a fase bipolar e o risco de virada antes de associar.'});
  return alerts;
}

// Perfis de segurança reutilizados em pares com indicação e evidência próprias.
const augmentationProfiles = {
  aripiprazole:{
    gain:'Pode ampliar a resposta depressiva ou o controle da fase bipolar, conforme a indicação do par.',
    risk:'Acatisia, inquietação, insônia, sintomas motores, alterações metabólicas e quedas.',
    monitor:'Acatisia, marcha, ortostase, peso, glicemia e lipídios. Inibidores de CYP2D6, como fluoxetina, paroxetina e bupropiona, podem exigir ajuste conforme a bula.',
    review:'Reavaliar tolerabilidade nas primeiras semanas e manter apenas com benefício clínico documentado.',
  },
  bupropion:{
    gain:'Pode ampliar a resposta antidepressiva. Fadiga pode orientar a discussão, mas não comprova maior eficácia para esse perfil.',
    risk:'Insônia, ansiedade, elevação pressórica, convulsões e quedas. No OPTIMUM, houve mais quedas com a potencialização por bupropiona.',
    monitor:'Pressão arterial, sono, ansiedade e marcha. Revisar risco convulsivo, transtornos alimentares e interações por CYP2D6.',
    review:'Reavaliar resposta e tolerância em retorno precoce. No transtorno bipolar, vigiar ativação, hipomania e sintomas mistos.',
  },
  mirtazapine:{
    gain:'Pode ser discutida quando insônia ou perda de apetite constituem um alvo relevante. O MIR não demonstrou benefício antidepressivo adicional clinicamente importante ao adicioná-la a ISRS/IRSN.',
    risk:'Sedação, aumento de apetite e peso, tontura e quedas. O tratamento pode acrescentar efeitos adversos sem melhorar a depressão.',
    monitor:'Sonolência diurna, marcha, ortostase, peso, apetite e evolução do sintoma-alvo.',
    review:'Definir o alvo antes de associar e rever a necessidade se não houver ganho mensurável ou se a sedação comprometer a função.',
  },
  brexpiprazole:{
    gain:'Adjuvante aprovado no Brasil para depressão maior em adultos com resposta inadequada. A evidência direta do OPTIMUM em idosos refere-se ao aripiprazol.',
    risk:'Acatisia, ganho de peso, alterações metabólicas, sonolência e quedas.',
    monitor:'Peso, glicemia, lipídios, sintomas motores e marcha. Conferir ajuste renal/hepático e interações conforme a bula.',
    review:'Reavaliar precocemente efeitos adversos e benefício sobre sintomas e funcionalidade.',
  },
  lithium:{
    gain:'Pode potencializar o antidepressivo ou ampliar a estabilização do humor, dependendo da fase e da combinação.',
    risk:'Toxicidade, tremor, alterações renais, tireoidianas e do cálcio. Desidratação, AINEs, IECA/BRA e diuréticos podem elevar a exposição.',
    monitor:'Função renal, eletrólitos, TSH, cálcio e litemia com horário de coleta padronizado. Conferir todos os medicamentos clínicos e a capacidade de seguimento.',
    review:'Reavaliar após cada ajuste, doença intercorrente ou mudança de medicamento interagente. Suspeita de toxicidade exige avaliação imediata.',
  },
  valproate:{
    gain:'Pode reforçar o controle de mania ou a estabilização do humor quando a fase e o par têm apoio de diretriz.',
    risk:'Sedação, tremor, ganho de peso, trombocitopenia, hepatotoxicidade e hiperamonemia. Considerar também as restrições reprodutivas.',
    monitor:'Hemograma/plaquetas, função hepática, peso e sinais neurológicos. Confusão nova pede investigação de toxicidade, inclusive hiperamonemia.',
    review:'Reavaliar tolerabilidade e necessidade da combinação após estabilização da fase aguda.',
  },
  lamotrigine:{
    gain:'Pode ampliar o controle da depressão bipolar. Não é tratamento da mania aguda.',
    risk:'Rash, inclusive reações cutâneas graves. Associação com valproato e retitulação após interrupção exigem esquemas próprios.',
    monitor:'Seguir a titulação específica do par e revisar interações. Orientar reconhecimento de lesão cutânea, lesão de mucosa e sintomas sistêmicos.',
    review:'Rash ou sinais sistêmicos exigem avaliação imediata. O benefício depende de titulação lenta e seguimento da resposta.',
  },
  quetiapine:{
    gain:'Pode tratar o componente psicótico ou reforçar o controle bipolar conforme a indicação da associação.',
    risk:'Sedação, ortostase, quedas, ganho de peso, alterações metabólicas e efeitos cardíacos.',
    monitor:'Marcha, nível de vigília, pressão em ortostase, peso, glicemia e lipídios. Rever ECG conforme os riscos e interações.',
    review:'Reavaliar sedação e função nas primeiras semanas. Programar revisão da necessidade após estabilização.',
  },
  olanzapine:{
    gain:'Pode tratar o componente psicótico da depressão. Sertralina + olanzapina tem evidência direta no STOP-PD, inclusive em idosos.',
    risk:'Ganho de peso, hiperglicemia, dislipidemia, sedação, ortostase e carga anticolinérgica.',
    monitor:'Peso, cintura, glicemia, lipídios, vigília, ortostase e sintomas motores. Em demência, discutir também AVC e mortalidade.',
    review:'Após remissão da depressão psicótica, decidir a duração com especialista. O STOP-PD II apoia continuidade por meses em pacientes selecionados, com avaliação do custo metabólico.',
  },
  risperidone:{
    gain:'Pode reforçar o controle da mania quando associada a lítio ou valproato.',
    risk:'Sintomas extrapiramidais, hiperprolactinemia, ortostase, quedas e alterações metabólicas.',
    monitor:'Sintomas motores, marcha, ortostase, peso e metabolismo. Conferir função renal e interações por CYP2D6.',
    review:'Reavaliar a necessidade após a fase aguda e reduzir exposição sem benefício documentado.',
  },
  lurasidone:{
    gain:'Pode ampliar a resposta na depressão bipolar I em associação a lítio ou valproato.',
    risk:'Acatisia, sintomas motores, náusea e sonolência. Indutores ou inibidores fortes de CYP3A4 podem contraindicar a associação.',
    monitor:'Acatisia, marcha e evolução do humor. Conferir administração com alimento, função renal/hepática e interações na bula.',
    review:'Reavaliar tolerabilidade nas primeiras semanas e resposta depressiva, incluindo ativação ou piora clínica.',
  },
  sertraline:{
    gain:'Na associação com olanzapina, trata o componente depressivo e tem evidência direta no STOP-PD.',
    risk:'Efeitos gastrointestinais, disfunção sexual, hiponatremia, sangramento e ativação.',
    monitor:'Sódio conforme os riscos, sangramento, interações serotoninérgicas, sono e evolução do humor. Rever função hepática e a bula.',
    review:'Acompanhar conjuntamente sintomas depressivos e psicóticos. Planejar a manutenção e eventuais retiradas com a equipe responsável.',
  },
};
function associationCandidates({context,base,stage,trials,symptoms,bipolarHistory}) {
  const option=(id,why,evidence,refs)=>({id,why,evidence,refs});
  if(context==='unipolar') {
    const list=[
      option('aripiprazole','Potencialização com evidência em idosos com depressão resistente após tentativas adequadas.','Evidência direta em idosos · OPTIMUM',['optimum','niceDep']),
      option('bupropion','Alternativa de potencialização estudada em idosos com depressão resistente. Pondere especialmente o risco de quedas.','Evidência direta em idosos · OPTIMUM',['optimum','niceDep']),
    ];
    if(symptoms.has('fatigue')&&!symptoms.has('insomnia')) list.reverse();
    if(['ssri','snri'].includes(drugs[base].category)&&(symptoms.has('insomnia')||symptoms.has('appetite')))
      list.push(option('mirtazapine','Discussão condicionada ao sintoma-alvo, com benefício antidepressivo adicional incerto.','Benefício adicional incerto · MIR',['mir','niceDep']));
    if(Number(trials)>=2) {
      list.push(option('brexpiprazole','Alternativa adjuvante de uso especializado após resposta inadequada.','Bula brasileira · evidência em adultos',['brexBr','niceDep']));
      list.push(option('lithium','Potencialização especializada após tentativas adequadas, quando for possível monitorar exposição e toxicidade.','Estudado em idosos · segunda etapa do OPTIMUM',['optimum','niceDep']));
    }
    return list;
  }
  if(context==='psychoticDepression') {
    if(isAntidepressant(base)) return [
      option('olanzapine',base==='sertraline'?'O par sertralina + olanzapina foi estudado diretamente na depressão psicótica, inclusive em idosos.':'NICE recomenda considerar antidepressivo + antipsicótico. A evidência direta do STOP-PD é para sertralina + olanzapina, e não para qualquer antidepressivo.',base==='sertraline'?'Evidência direta do par · STOP-PD':'Recomendação de diretriz · extrapolação do par',['niceDep','stopPd','stopPd2']),
      option('quetiapine','É uma das opções citadas pelo NICE para combinar com antidepressivo na depressão psicótica. A evidência específica em idosos é mais limitada.','Recomendação de diretriz · NICE',['niceDep']),
    ];
    if(base==='olanzapine') return [option('sertraline','O par foi estudado diretamente na depressão psicótica, inclusive em pessoas idosas.','Evidência direta do par · STOP-PD',['stopPd','stopPd2','niceDep'])];
  }
  if(context==='mania') {
    if(['lithium','valproate'].includes(base)) return ['quetiapine','aripiprazole','risperidone'].map(id=>option(id,'Combinação apoiada por CANMAT/ISBD para mania. Em idosos, a hierarquia e a tolerabilidade exigem avaliação individual.','Diretriz para adultos · evidência geriátrica limitada',['bipolar']));
    if(['quetiapine','aripiprazole','risperidone'].includes(base)) return ['lithium','valproate'].map(id=>option(id,'Combinação apoiada por CANMAT/ISBD para mania. Em idosos, considerar causas secundárias e a capacidade de monitorização.','Diretriz para adultos · evidência geriátrica limitada',['bipolar']));
  }
  if(context==='bipolar1') {
    if(['lithium','valproate'].includes(base)) {
      const list=[option('lurasidone','Associação a lítio ou valproato apoiada pela diretriz para depressão bipolar I.','Diretriz CANMAT/ISBD · depressão bipolar I',['bipolar'])];
      if(base==='lithium') list.push(option('lamotrigine','Adjuvância apoiada pela diretriz na depressão bipolar I, com titulação lenta e acompanhamento especializado.','Diretriz CANMAT/ISBD · adjuvância',['bipolar']));
      return list;
    }
    if(base==='lurasidone') return ['lithium','valproate'].map(id=>option(id,'O par lurasidona + lítio ou valproato tem apoio de diretriz para a fase depressiva bipolar I.','Diretriz CANMAT/ISBD · depressão bipolar I',['bipolar']));
  }
  if(context==='bipolar2'&&['lithium','valproate','lamotrigine','quetiapine'].includes(base)&&['partial','absent'].includes(stage)&&!bipolarHistory.size)
    return [option('bupropion','Adjuvância de segunda linha em depressão bipolar II selecionada. Requer ausência de sintomas mistos, ciclagem rápida e virada prévia, além de revisão do tratamento estabilizador.','Segunda linha na diretriz · avaliação especializada',['bipolar'])];
  if(context==='maintenance') {
    if(['lithium','valproate'].includes(base)) return ['quetiapine','aripiprazole'].map(id=>option(id,'Combinação apoiada na manutenção do bipolar I. A decisão depende do polo predominante, das recaídas e da resposta prévia.','Diretriz CANMAT/ISBD · manutenção bipolar I',['bipolar']));
    if(['quetiapine','aripiprazole'].includes(base)) return ['lithium','valproate'].map(id=>option(id,'Combinação apoiada na manutenção do bipolar I, conforme trajetória de recaídas e resposta anterior.','Diretriz CANMAT/ISBD · manutenção bipolar I',['bipolar']));
  }
  return [];
}
const PSYCHIATRIENET_GENERIC_ADD='Iniciar conforme a posologia e a titulação usuais para a indicação.';

function uniqueGuidanceItems(lists) {
  const seen=new Set();
  const items=[];
  for(const list of lists) {
    for(const item of list??[]) {
      const text=String(item).trim();
      if(!text || seen.has(text)) continue;
      seen.add(text);
      items.push(text);
    }
  }
  return items;
}

function psychiatrienetCombinationRecord(fromId, toId) {
  if(typeof psychiatrienetMood==='undefined' || typeof psychiatrienetCombinations==='undefined') return null;
  const fromSlug=psychiatrienetMood[fromId];
  const toSlug=psychiatrienetMood[toId];
  if(!fromSlug || !toSlug || fromId===toId) return null;
  return psychiatrienetCombinations['combining-'+fromSlug+'-'+toSlug]??null;
}

function associationPairGuidance(currentId, addedId) {
  const primary=psychiatrienetCombinationRecord(currentId, addedId);
  const reverse=psychiatrienetCombinationRecord(addedId, currentId);
  if(!primary && !reverse) return null;
  const records=[primary, reverse].filter(Boolean);
  const adjust=uniqueGuidanceItems(records.map(item=>item.adjust));
  const monitor=uniqueGuidanceItems(records.map(item=>item.monitor));
  const caution=uniqueGuidanceItems(records.map(item=>item.caution));
  const add=uniqueGuidanceItems(records.map(item=>item.add)).filter(item=>item!==PSYCHIATRIENET_GENERIC_ADD);
  const discouraged=records.some(item=>item.discouraged);
  if(!adjust.length && !monitor.length && !caution.length && !add.length && !discouraged) return null;
  const detail=primary
    ? 'combining-'+psychiatrienetMood[currentId]+'-'+psychiatrienetMood[addedId]
    : 'combining-'+psychiatrienetMood[addedId]+'-'+psychiatrienetMood[currentId];
  const baseUrl=typeof psychiatrienetDetailBase==='string'?psychiatrienetDetailBase:'https://www.psychiatrienet.nl/switchdetail/';
  return {
    currentId, addedId,
    title:(drugs[currentId]?.name??currentId)+' + '+(drugs[addedId]?.name??addedId),
    adjust, add, monitor, caution, discouraged,
    url:baseUrl+detail,
  };
}

function associationPairKey(a,b) {
  return [a,b].sort().join('|');
}

function associationCollectPairGuidance(pairs) {
  const seen=new Set();
  const items=[];
  for(const [currentId, addedId] of pairs) {
    const key=associationPairKey(currentId, addedId);
    if(seen.has(key)) continue;
    const guidance=associationPairGuidance(currentId, addedId);
    if(!guidance) continue;
    seen.add(key);
    items.push(guidance);
  }
  return items;
}

function associationRegimenPairGuidance(ids) {
  const unique=[...new Set((ids??[]).filter(Boolean))];
  const pairs=[];
  for(let i=0;i<unique.length;i++) {
    for(let j=i+1;j<unique.length;j++) pairs.push([unique[i], unique[j]]);
  }
  return associationCollectPairGuidance(pairs);
}

function associationOptionPairGuidance(base, candidate, currentIds=[]) {
  const others=[...new Set((currentIds??[]).filter(id=>id && id!==base && id!==candidate))];
  return associationCollectPairGuidance([
    [base, candidate],
    ...others.map(id=>[id, candidate]),
  ]);
}

function associationPlan(input) {
  const {context,base,cog,stage,adequacy,weeks,trials,symptoms,risks,bipolarHistory}=input;
  const ids=[...new Set([base,...input.ids].filter(id=>drugs[id]))];
  const alerts=associationAlerts({...input,ids});
  const result={title:'Complete o tratamento em uso',text:'Informe o problema tratado, o medicamento atual, a resposta e o perfil cognitivo para comparar opções.',kind:'info',options:[],excluded:[],notes:[],alerts,refs:[],regimenPairGuidance:associationRegimenPairGuidance(ids)};
  const stop=(title,text,refs=[],kind='info')=>Object.assign(result,{title,text,refs,kind});
  if(input.urgent) return stop('Avaliação imediata antes de associar','Risco imediato ou suspeita de toxicidade grave exigem avaliação e reconciliação do tratamento antes de adicionar medicamentos.',['samu','nice'],'danger');
  if(!associationContexts[context]||!drugs[base]||!cognition[cog]||!combinationStages[stage]) return result;
  if(!associationBaseIds(context).includes(base)) return stop('Confira o medicamento e a indicação','Selecione um medicamento compatível com o problema tratado.');
  const currentBlocks=ids.flatMap(id=>medicationExclusions(id,cog,risks).map(issue=>[id,issue.reason]));
  if(currentBlocks.length||alerts.some(item=>item.kind==='danger')) {
    result.excluded=currentBlocks;
    return stop('Revisar a segurança do tratamento atual','O esquema informado tem uma situação de contraindicação ou forte evitação clínica. Reveja esses pontos antes de intensificar.',['bula','beers'],'danger');
  }
  if(['unipolar','psychoticDepression'].includes(context)&&risks.has('bipolar'))
    return stop('Reavaliar o diagnóstico e a fase','A história de mania ou hipomania muda o caminho terapêutico. Caracterize o transtorno bipolar antes de escolher uma potencialização antidepressiva.',['bipolar'],'warn');
  if(stage==='intolerant') return stop('Reavaliar tolerabilidade antes de associar','Efeitos adversos limitantes favorecem revisar dose, interações e possibilidade de troca. Acrescentar outro fármaco pode ampliar a carga de efeitos adversos.',['niceDep','beers'],'warn');
  if(stage==='stable') return stop('Definir o benefício que ainda se busca','Com resposta satisfatória, reveja se existe sintoma-alvo, recaída ou indicação independente que justifique outra medicação. A combinação de manutenção depende também da trajetória prévia.',['bipolar','niceDep']);
  if(context==='bpsd'&&!isDementia(cog)) return stop('Confirmar a indicação e o perfil cognitivo','Sintomas comportamentais da demência pressupõem demência. Recaracterize a condição antes de discutir uma associação.',['nice']);
  const reviewContexts={
    anxiety:['Reavaliar o tratamento da ansiedade','Reveja o diagnóstico, a tentativa atual, a psicoterapia e as causas clínicas. Este cenário não tem um par adjuvante modelado na ferramenta. Uma associação exige indicação específica e avaliação especializada.',['anxiety','beers']],
    insomnia:['Reavaliar as causas e a carga sedativa','Insônia persistente exige investigar causas e acesso à TCC-I. Este cenário não tem um par adjuvante modelado. Somar hipnóticos ou sedativos aumenta riscos, especialmente em idosos.',['insomnia','beers']],
    bpsd:['Definir o sintoma-alvo e revisar gatilhos','Reveja dor, ambiente e medidas com cuidadores. Não há um par adjuvante modelado para este cenário. Alvos independentes ou psicose/agitação grave pedem avaliação individual.',['ccsBpsd','nice']],
    psychosis:['Revisar resposta, adesão e resistência','Não há um par adjuvante modelado para este cenário. Resistência e eventuais estratégias com clozapina exigem avaliação especializada. Sobreposição breve durante uma troca tem outro objetivo.',['pcdtCloz','maudsley']],
  };
  if(reviewContexts[context]) return stop(...reviewContexts[context]);
  if(['unipolar','bipolar2'].includes(context)&&adequacy!=='yes') return stop('Confirmar se a tentativa foi adequada','Reveja diagnóstico, adesão, dose eficaz e tolerada e duração antes de escolher uma associação. Marque a adequação após essa avaliação.',['niceDep','bipolar']);
  if(context==='unipolar'&&weeks!==''&&Number(weeks)<4) return stop('Rever a duração informada','Foram informadas menos de quatro semanas na dose atual. Isso não confirma uma tentativa adequada. Revise a trajetória e a urgência do quadro antes de intensificar.',['niceDep']);
  if(['unipolar','bipolar2','maintenance'].includes(context)&&stage==='review') return stop('Caracterizar a resposta primeiro','Registre resposta, tolerabilidade e o que permanece como alvo antes de escolher um segundo medicamento.',['niceDep','bipolar']);
  if(context==='bipolar2'&&(bipolarHistory.size||risks.has('mania'))) return stop('Rever a fase antes de acrescentar antidepressivo','Sintomas mistos, ciclagem rápida ou virada prévia tornam a adjuvância antidepressiva inadequada como sugestão automática. Reveja o tratamento estabilizador com especialista.',['bipolar'],'warn');
  if(context==='bipolar2'&&!input.bipolarReviewed) return stop('Completar o histórico bipolar','Confirme a revisão de virada por antidepressivo, sintomas mistos e ciclagem rápida antes de discutir uma adjuvância antidepressiva.',['bipolar']);
  if(context==='unipolar'&&ids.filter(isAntidepressant).length>1) return stop('Revisar os antidepressivos já associados','O esquema já contém mais de um antidepressivo. Avalie o papel de cada agente e a resposta antes de acrescentar outro potencializador.',['niceDep'],'warn');
  if(['unipolar','psychoticDepression'].includes(context)&&ids.some(id=>drugs[id].category==='maoi')) return stop('Associação com IMAO exige planejamento próprio','A ferramenta não modela adjuvância com IMAO. Interações e intervalos precisam ser definidos em avaliação especializada.',['bula','spsMAOI'],'warn');
  result.title='Opções para '+drugs[base].name;
  result.text='Possibilidades para discutir em '+associationContexts[context].toLocaleLowerCase('pt-BR')+', conforme a resposta e as características informadas.';
  if(context==='psychoticDepression') result.notes.push('A combinação de antidepressivo e antipsicótico pode ser considerada desde o início. O quadro pede avaliação especializada de gravidade, risco e possibilidade de ECT, sem exigir falha prévia de monoterapia.');
  if(['mania','bipolar1','bipolar2','maintenance'].includes(context)) result.notes.push('As recomendações bipolares consideram a fase e o histórico. Parte da evidência é de adultos mais jovens. Em idosos, individualize tolerabilidade, causas secundárias e monitorização.');
  if(context==='mania') result.notes.push('Mania ou episódio misto requer avaliação rápida da gravidade, dos riscos e da necessidade de atendimento protegido.');
  if(context==='unipolar'&&Number(trials)<2) result.notes.push('O OPTIMUM estudou idosos com depressão resistente após pelo menos duas tentativas adequadas. Com menos tentativas, a discussão de adjuvância se apoia também em diretrizes para adultos e exige ponderar otimização ou troca.');
  for(const candidate of associationCandidates(input)) {
    const {id}=candidate;
    if(ids.includes(id)) continue;
    const reasons=medicationExclusions(id,cog,risks).map(issue=>issue.reason);
    const augmented=[...ids,id];
    const interactions=interactionFindings(augmented);
    reasons.push(...interactions.filter(item=>item.kind==='danger').map(item=>item.text));
    if(isAntipsychotic(id)&&ids.some(isAntipsychotic)) reasons.push('Já existe antipsicótico em uso. A ferramenta não sugere somar dois antipsicóticos.');
    if(context==='unipolar'&&isDementia(cog)&&isAntipsychotic(id)) reasons.push('Em demência, a potencialização antidepressiva com antipsicótico exige avaliação especializada de indicação e risco.');
    if(id==='bupropion'&&risks.has('falls')) reasons.push('Quedas ou ortostase marcadas pesam contra esta opção, que teve mais quedas no OPTIMUM.');
    if(id==='mirtazapine'&&symptoms.has('daytime')) reasons.push('Sonolência diurna marcada pesa contra acrescentar uma opção sedativa.');
    if(reasons.length) {result.excluded.push([id,[...new Set(reasons)].join(' ')]);continue;}
    const warnings=[...medicationPrecautions(id,risks,cog),...interactions.filter(item=>item.kind==='warn').map(item=>item.text)];
    if(symptoms.has('anxiety')&&id==='bupropion') warnings.push('Ansiedade residual pede acompanhar possível ativação, inquietação e piora do sono com bupropiona.');
    if(symptoms.has('hyperphagia')&&['mirtazapine','olanzapine','quetiapine','brexpiprazole','valproate'].includes(id)) warnings.push('O ganho de peso indesejável informado pesa contra opções que ampliem apetite ou carga metabólica. Defina como acompanhar esse risco.');
    if(symptoms.has('daytime')&&isSedating(id)) warnings.push('A sonolência diurna informada pode piorar com esta opção. Avalie vigília, função e risco de quedas.');
    if(isAntipsychotic(id)&&isDementia(cog)) warnings.push('Antipsicóticos em pessoas com demência aumentam o risco de AVC e mortalidade. A indicação deve ser discutida e acompanhada com especialista.');
    if(input.opioids&&augmented.some(isSedating)) warnings.push('O opioide ou depressor do SNC informado aumenta a necessidade de rever sedação e função respiratória.');
    if(augmented.length>=3) warnings.push('A adição resulta em três ou mais fármacos psicoativos. Reveja a carga cumulativa, o objetivo e a necessidade de cada um.');
    const gain=context==='unipolar'&&id!=='mirtazapine'
      ? 'Pode ampliar a resposta depressiva preservando o antidepressivo tolerado.'
      : context==='mania'?'Pode reforçar o controle dos sintomas maníacos ou mistos, com acompanhamento da resposta e da tolerabilidade.'
      : ['bipolar1','bipolar2'].includes(context)?'Pode ampliar a resposta na fase depressiva bipolar, conforme o par e a trajetória clínica.'
      : context==='maintenance'?'Pode reduzir o risco de recaídas no bipolar I quando a trajetória e a resposta prévia justificam a combinação.'
      : context==='psychoticDepression'&&id!=='sertraline'?'Pode tratar o componente psicótico enquanto o antidepressivo trata o componente depressivo.'
      : augmentationProfiles[id].gain;
    const review=id==='bupropion'&&context==='unipolar'?'Reavaliar sintomas, função e tolerância em retorno precoce, com atenção a sono, pressão e marcha.':augmentationProfiles[id].review;
    result.options.push({...augmentationProfiles[id],...candidate,gain,review,access:associationSusAccess(id,context),title:drugs[base].name+' + '+drugs[id].name,warnings:[...new Set(warnings)],pairGuidance:associationOptionPairGuidance(base,id,input.ids)});
  }
  result.refs=[...new Set(result.options.flatMap(option=>option.refs))];
  if(!result.options.length) {
    result.title=result.excluded.length?'As opções modeladas foram afastadas pelos riscos':'Não há associação modelada para este medicamento e indicação';
    result.text='A seleção não gerou uma opção adjuvante com apoio e segurança suficientes nas regras cadastradas. Revise o tratamento e discuta outras estratégias com a equipe.';
    result.refs=['niceDep','bipolar','beers'];
  }
  return result;
}
