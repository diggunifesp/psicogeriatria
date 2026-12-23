const transitionContexts = {
  unipolar:'Depressão unipolar', resistant:'Depressão unipolar resistente', anxiety:'Ansiedade',
  insomnia:'Insônia', bpsd:'BPSD · sintomas na demência', bipolar1:'Bipolar I · depressão',
  bipolar2:'Bipolar II · depressão', mania:'Mania / hipomania ou sintomas mistos',
  maintenance:'Transtorno bipolar · manutenção', psychosis:'Transtorno psicótico',
};
const transitionReasons = {
  response:'Resposta insuficiente', partial:'Resposta parcial com boa tolerância', adverse:'Efeito adverso não urgente',
  deprescribe:'Redução ou retirada planejada', access:'Acesso ou custo',
};
const contextProfiles = {
  unipolar:['hazzard','dep'],resistant:['hazzard','optimum'],anxiety:['anxiety'],insomnia:['insomnia','beers'],
  bpsd:['nice','bpsd','hazzard'],bipolar1:['bipolar'],bipolar2:['bipolar','dsm'],mania:['bipolar','dsm'],
  maintenance:['bipolar'],psychosis:['apswitch','maudsley'],
};
const moodCover=['quetiapine','lithium','lamotrigine','valproate','lurasidone','olanzapine','aripiprazole','carbamazepine'];
const serotoninIds=['fluoxetine','sertraline','escitalopram','citalopram','fluvoxamine','paroxetine','venlafaxine','desvenlafaxine','duloxetine','vortioxetine','vilazodone','clomipramine','trazodone','buspirone'];
const highSedation=['quetiapine','clozapine','olanzapine','mirtazapine','trazodone','amitriptyline','lemborexant','gabapentin','pregabalin','valproate','ketamine','esketamine','chlorpromazine','levomepromazine'];
const qtConcern=['citalopram','escitalopram','haloperidol','ziprasidone','clomipramine','amitriptyline','imipramine','amisulpride','sulpiride','chlorpromazine','levomepromazine'];
const sodiumConcern=[...serotoninIds,'carbamazepine','oxcarbazepine'];
const isSedating = (id) => isHypnotic(id) || highSedation.includes(id);
const categoryOf = (id) => drugs[id]?.category;

function interactionFindings(ids) {
  const all=[...new Set(ids.filter(Boolean))];
  const findings=[];
  const count=(f)=>all.filter(f).length;
  const has=(...keys)=>keys.every(k=>all.includes(k));
  const add=(kind,text)=>findings.push({kind,text});
  if(has('tranylcypromine','lisdexamfetamine')) add('danger','Lisdexanfetamina com IMAO é contraindicada; respeitar o intervalo de 14 dias após o IMAO.');
  if(has('tranylcypromine','modafinil')) add('warn','Modafinila com IMAO requer revisão especializada; faltam estudos adequados dessa interação.');
  if(all.includes('lisdexamfetamine')&&all.some(id=>serotoninIds.includes(id))) add('warn','Lisdexanfetamina com serotoninérgicos pode causar síndrome serotoninérgica. Rever indicação, dose e vigilância clínica.');
  if(count(id=>['modafinil','lisdexamfetamine','methylphenidate'].includes(id))>1) add('warn','Mais de um estimulante/promotor de vigília no esquema: rever duplicidade, PA/pulso, sono, peso e sintomas psiquiátricos.');
  if(all.includes('modafinil')&&all.some(id=>['diazepam','clomipramine','carbamazepine'].includes(id))) add('warn','Modafinila pode alterar ou ter sua exposição alterada nesta combinação por CYP2C19/CYP3A4; conferir a bula e a monitorização.');
  if (all.includes('tranylcypromine') && all.some(id=>id!=='tranylcypromine'&&(isAntidepressant(id)||['buspirone','esketamine','ketamine'].includes(id)))) add('danger','IMAO com antidepressivo ou outro fármaco listado de interação importante exige revisar contraindicações e intervalo específico. Não sobreponha sem avaliação especializada.');
  if (has('fluvoxamine','duloxetine') || has('fluvoxamine','agomelatine')) add('danger','A fluvoxamina pode elevar muito a exposição à duloxetina ou à agomelatina ao inibir CYP1A2. Evite a sobreposição.');
  if (has('fluvoxamine','clozapine')) add('danger','Fluvoxamina pode elevar substancialmente a clozapinemia. Manter ou retirar a fluvoxamina altera a exposição e requer supervisão especializada.');
  if (has('clozapine','carbamazepine')) add('danger','Clozapina com carbamazepina acumula risco de supressão medular e interação enzimática. Evite a combinação.');
  if (has('lurasidone','carbamazepine')) add('danger','Carbamazepina é indutora forte de CYP3A4 e pode reduzir muito a exposição à lurasidona. A combinação é contraindicada na bula.');
  if (all.includes('clomipramine') && all.some(id=>id!=='clomipramine' && serotoninIds.includes(id))) add('danger','Clomipramina com outro serotoninérgico relevante eleva risco de toxicidade serotoninérgica. Para a troca, evite sobreposição e verifique o intervalo do par.');
  if (has('valproate','lamotrigine')) add('warn','Valproato eleva a exposição à lamotrigina. Início, ajuste, interrupção e retirada do valproato mudam a estratégia de titulação e o risco de rash.');
  if (count(isAntipsychotic)>1) add('warn','Dois antipsicóticos podem somar sedação, sintomas motores e risco cardiovascular. Se a sobreposição fizer parte de uma troca, registre a data de saída do primeiro.');
  if (count(isSedating)>1) add('warn','Sedativos concomitantes podem somar quedas, sonolência e comprometimento respiratório. Confira também álcool, opioides e apneia.');
  if (count(id=>qtConcern.includes(id))>1) add('warn','Mais de um fármaco com efeito relevante em QT. Reveja ECG, potássio, magnésio e medicações clínicas interagentes.');
  if (count(id=>serotoninIds.includes(id))>1) add('warn','Sobreposição serotoninérgica exige justificativa e vigilância. Agitação, sudorese, clônus, hiperreflexia ou febre pedem avaliação rápida.');
  if (count(id=>sodiumConcern.includes(id))>1) add('warn','A combinação inclui mais de um fármaco associado a hiponatremia. Reforce o plano de sódio, especialmente com tiazídico ou histórico de SIADH.');
  if (all.some(id=>['bupropion','fluoxetine','paroxetine'].includes(id)) && all.some(id=>['aripiprazole','brexpiprazole','risperidone','nortriptyline','clomipramine','imipramine'].includes(id))) add('warn','Inibição de CYP2D6 pode elevar a exposição do antipsicótico ou tricíclico. Consulte os ajustes e a persistência do efeito conforme cada bula.');
  return findings;
}

function transitionPlan(input) {
  const {from,to,context,cog,dose,months,reason,flags,current,formulation}=input;
  const label = (title,kind='info',steps=[],refs=[])=>({title,kind,steps,refs:['maudsley',...(contextProfiles[context]??[]),...refs],notes:[],alerts:[]});
  if (flags.has('urgent')) return label('Avaliação imediata antes da troca','danger',['Risco imediato, suspeita de toxicidade grave ou abstinência complicada têm prioridade. Avalie clinicamente antes de montar um esquema.'],['samu']);
  if (!drugs[from] || (!drugs[to] && to!=='stop') || !transitionContexts[context] || !cognition[cog] || !(dose>0) || !Number.isFinite(dose) || months==='' || !(Number(months)>=0) || !Number.isFinite(Number(months)) || !reason || !formulation) {
    return label('Preencha origem, destino e contexto');
  }
  const a=drugs[from], b=drugs[to];
  if (from===to) return label('Selecione um destino diferente','warn',['Use a ficha do medicamento para ajustes e monitorização da mesma substância.']);
  if (context==='bpsd' && !isDementia(cog)) return label('Confirme o perfil cognitivo e a indicação','warn',['BPSD pressupõe demência. Recaracterize o sintoma e a condição antes de planejar a troca.']);
  if ((isLewy(cog)||cog==='unknown') && isAntipsychotic(to) && (context==='bpsd'||isLewy(cog))) return label('Revisão especializada antes de iniciar outro antipsicótico','danger',['Corpos de Lewy, demência da doença de Parkinson ou subtipo ainda indefinido mudam o risco motor e de sensibilidade. Confirme a indicação com a equipe e reveja causas reversíveis.'],['nice','pd']);
  if (context==='mania') return label('Defina a fase e a urgência antes de trocar','danger',['Suspeita de mania, hipomania ou sintomas mistos é uma mudança da indicação. Revise segurança, causas secundárias e antidepressivos em uso com a equipe.'],['bipolar']);

  const destinationRisks=new Set(flags);
  if(flags.has('renal')) destinationRisks.add('kidney');
  const destinationBlocks=b?medicationExclusions(to,cog,destinationRisks):[];
  if(destinationBlocks.length){
    return label('Reveja a segurança do medicamento de destino','danger',destinationBlocks.map(issue=>issue.reason),destinationBlocks.flatMap(issue=>issue.refs));
  }

  const other = current.filter(id=>id!==from);
  if (b && other.includes(to)) return label('O destino já consta no esquema mantido','warn',['Confira se o objetivo é retirar a origem, ajustar uma dose ou mudar a indicação de um fármaco já em uso.']);
  if (context==='bpsd' && isAntipsychotic(to) && !flags.has('bpsdIndication')) return label('Confirme a indicação para substituir o antipsicótico','warn',['Em BPSD, revise gatilhos e medidas de suporte. Reserve antipsicótico a sofrimento grave ou risco de dano e documente o alvo.'],['nice','bpsd']);
  const alerts=interactionFindings([...(b?[to]:[]),...other]);
  if (alerts.some(x=>x.kind==='danger')) {
    const blocked=label('Resolva as interações do esquema de destino','danger',['Reveja o destino ou o medicamento mantido e consulte a bula e a equipe antes de definir datas.'],['bula']);
    blocked.alerts=alerts;
    return blocked;
  }
  let plan;
  if (formulation==='other' || input.targetRoute==='other' || ['nmda'].includes(a.category) || b?.category==='nmda') {
    plan=label('Planejamento pela equipe responsável','warn',['Vias injetáveis, depósito, formulações incertas e tratamentos supervisionados exigem revisar a formulação exata, data da última dose e protocolo do serviço antes de aplicar um esquema.'],['apswitch','bula']);
  } else if (from==='clozapine'||to==='clozapine') {
    plan=label('Transição com clozapina exige supervisão','danger',['Antes de iniciar, confirme hemograma/neutrófilos, contraindicações, interações, capacidade de seguimento e monitorização cardíaca conforme protocolo.', 'Para retirada eletiva, coordene redução progressiva. Interrupção abrupta pode causar rebote colinérgico ou recrudescimento de psicose. Se houve pausa superior a 48 horas, confirmar retitulação antes de reiniciar.'],['pcdtCloz','apswitch']);
  } else if (from==='tranylcypromine'||to==='tranylcypromine') {
    const washout = from==='fluoxetine' ? 'O SPS descreve intervalo de 5 a 6 semanas após a última fluoxetina antes de iniciar IMAO. A equipe confirma o intervalo conforme bula e caso.' :
      from==='tranylcypromine'&&b&&isAntidepressant(to) ? 'Após tranilcipromina, o SPS em geral orienta 14 dias antes de muitos antidepressivos. Confirme o intervalo específico do destino e da bula.' :
      'O intervalo depende do fármaco de origem e do destino. Confirme a bula e a tabela específica com a equipe.';
    plan=label('IMAO: retirada e intervalo sem sobreposição','danger',['Planeje a retirada e confirme ausência de sobreposição. Revise também medicamentos clínicos, suplementos e substâncias serotoninérgicas.',washout],['spsMAOI','spsSSRI']);
  } else if (isHypnotic(from)) {
    const dependence = Number(months)>=1 || flags.has('withdrawal');
    const benzo=a.category==='benzo';
    const guide=benzo?'asam':'deprescribeZ';
    if(from==='clobazam') return label('Confirme se o fármaco integra o controle de crises','warn',['Quando o clobazam tem indicação anticonvulsivante, planeje qualquer retirada em conjunto com a equipe que acompanha a epilepsia. Evite interromper abruptamente.'],['asam','bula']);
    plan=label(to==='stop'?'Desprescrição do hipnótico':'Planeje primeiro a retirada do hipnótico','warn',[
      benzo && dependence ? 'Evite interrupção abrupta. Como referência inicial para redução de benzodiazepínico, a ASAM sugere cerca de 5 a 10% a cada 2 a 4 semanas, com ajustes, pausas e reduções menores no fim conforme tolerância.' :
        'Confirme frequência real, tempo total, uso intermitente e histórico de abstinência. Combine redução progressiva quando houver uso regular e individualize as etapas.',
      'Reveja sono, ansiedade, marcha, tremor e confusão a cada etapa. História de convulsão ou abstinência grave pode exigir ambiente monitorado.',
      ...(b?['A escolha de um novo fármaco segue a indicação clínica. Evite substituir automaticamente por outro benzodiazepínico, droga Z ou por um agente de meia-vida longa em idosos.']:[]),
    ],[guide,'beers']);
  } else if (to==='stop') {
    if (context==='bpsd' && isAntipsychotic(from)) {
      const eligible=Number(months)>=3 && flags.has('bpsdStable');
      const doseText=(value)=>value.toLocaleString('pt-BR',{maximumFractionDigits:4});
      plan=label('Avalie retirada progressiva do antipsicótico','info',[
        'Em BPSD, se sintomas estão estáveis ou o tratamento não trouxe resposta, reavalie necessidade, duração, gravidade inicial e risco de recaída. A diretriz de desprescrição usa como cenário típico ≥3 meses de tratamento.',
        eligible ?
          'A diretriz ilustra reduções de 25 a 50% a cada 1 a 2 semanas. Para a dose informada, a primeira etapa corresponde a '+doseText(dose*.50)+' a '+doseText(dose*.75)+' mg/dia em termos matemáticos. Confirme a apresentação, o ritmo e a indicação clínica antes de prescrever.' :
          'A faixa numérica se aplica a casos elegíveis com pelo menos 3 meses e sintomas estáveis ou sem benefício. Se esses critérios forem atendidos, revise também história, apresentação e tolerância antes de definir etapas.',
        'Combine um alvo observável e seguimento com cuidador. Diferencie rebote transitório, reaparecimento do sintoma e gatilhos clínicos novos.',
      ],['deprescribeAP','nice']);
    } else if (from==='lithium') {
      plan=label('Retirada gradual de lítio','warn',['Planeje redução ao longo de pelo menos 4 semanas, preferencialmente até 3 meses, segundo o NICE, inclusive se outra opção foi iniciada. Acompanhe sinais de mania e depressão durante a retirada e nos 3 meses seguintes.'],['niceBip']);
    } else {
      plan=label('Retirada progressiva planejada','info',['Confirme a indicação e a estabilidade. Combine etapas progressivas, revisões clínicas e pausas conforme tolerância. Reduções menores podem ser necessárias perto do fim.'],['spsMonitor']);
    }
  } else if (context.startsWith('bipolar') || context==='maintenance') {
    plan=label('Planeje a cobertura do humor antes da transição','warn',[
      context==='bipolar2' ? 'Para depressão bipolar tipo II, confirme ausência de mania prévia e de sintomas mistos. Quetiapina tem recomendação de primeira linha na diretriz CANMAT/ISBD. Lítio e lamotrigina são opções de segunda linha na fase depressiva.' :
        'Confirme o polo atual, tratamento de manutenção, história de virada e resposta anterior. Em bipolar I, evite antidepressivo em monoterapia.',
      'Defina com a equipe quando a nova estratégia terá cobertura clínica suficiente. Titulação de lamotrigina e monitorização de lítio/valproato dependem do esquema em uso.',
      'Combine seguimento para redução da necessidade de sono, energia anormal, aceleração, impulsividade e piora depressiva.',
    ],['bipolar','niceBip']);
    if (isAntidepressant(to)) plan.notes.push(context==='bipolar2' ? 'CANMAT lista sertralina e venlafaxina como opções de segunda linha principalmente em depressão bipolar II não mista. A indicação requer avaliação de virada, resposta e cobertura do humor.' : 'Confirme tratamento estabilizador concomitante e a indicação específica antes de discutir antidepressivo.');
  } else if (isAntipsychotic(from)&&isAntipsychotic(to)) {
    if (context==='bpsd') {
      plan=label('Em BPSD, compare retirar com substituir','warn',['Confirme sofrimento grave ou risco de dano, gatilhos revisados e alvo mensurável. Se houve estabilidade ou ausência de benefício, discuta desprescrição antes de substituir.', 'Quando a indicação persiste, consulte a tabela do par e adapte o ritmo ao idoso. Evite manter dois antipsicóticos como estratégia de rotina. Planeje revisão do alvo e marcha até 6 semanas ou antes.'],['nice','deprescribeAP','apswitch']);
    } else {
      plan=label('Troca de antipsicóticos com vigilância','warn',['Consulte o par e a formulação na tabela de antipsicóticos. A transição pode ser direta em alguns pares ou exigir sobreposição curta e retirada progressiva, conforme farmacocinética e risco de descompensação.', 'Combine observação de ortostase, sintomas motores, sedação e recaída.'],['apswitch','niceBip']);
      if (from==='risperidone' && ['aripiprazole','brexpiprazole'].includes(to)) {
        const slower=to==='brexpiprazole';
        const example=slower?
          'A tabela adulta sugere introduzir o brexpiprazol no dia 1 e reavaliar a risperidona no dia 4. Acima de 3 mg/dia, sugere reduzir a risperidona pela metade no dia 4 e retirar no dia 10.' :
          'Na tabela adulta, introduz-se o aripiprazol no dia 1. Acima de 3 mg/dia de risperidona, a tabela sugere reduzi-la pela metade no dia 1 e retirar no dia 5.';
        plan.notes.push(example+' Confirme adaptação geriátrica, dose de destino e tolerância. Essas referências são para fármacos orais e não se aplicam automaticamente a BPSD.');
      }
    }
  } else if (isAntidepressant(from)&&isAntidepressant(to)) {
    plan=antidepressantTransition(input);
  } else {
    plan=label('Revise as indicações em paralelo','warn',['O destino pertence a outra estratégia terapêutica. Defina se é substituição, potencialização ou tratamento de outro alvo.', 'Combine retirada, início e monitorização com base nas indicações e na ficha de cada medicamento.']);
  }
  plan.alerts=alerts;
  plan.refs.push(...(contextProfiles[context]??[]));
  if (context==='bpsd' && isAntipsychotic(from) && b && !isAntipsychotic(to)) plan.notes.push('Confirme se há indicação independente do destino. A retirada do antipsicótico precisa de plano próprio, com alvo e revisão junto ao cuidador.');
  if (b && (from==='fluvoxamine'||from==='paroxetine'||from==='fluoxetine')) {
    plan.notes.push('A inibição enzimática pode persistir na transição. Revise a lista completa, inclusive se os fármacos não forem tomados no mesmo dia.');
  }
  if (flags.has('withdrawal') || Number(months)>=12) plan.notes.push('História de retirada difícil ou uso prolongado favorece passos menores e reavaliações mais próximas, sobretudo no fim da redução.');
  if (flags.has('sodium') && (isAntidepressant(to)||sodiumConcern.includes(to))) plan.notes.push('Hiponatremia prévia ou risco atual pede revisão da causa e sódio basal conforme contexto. Se SIADH foi atribuída ao fármaco atual, confirme a segurança de outro da mesma classe.');
  if (flags.has('falls') && isSedating(to)) plan.notes.push('O destino pode agravar quedas ou ortostase. Reavalie a escolha e evite sobrepor sedativos sem plano de vigilância.');
  if (flags.has('qt') && qtConcern.includes(to)) plan.notes.push('QT prolongado ou risco conhecido exige revisar o ECG, eletrólitos e a plausibilidade do destino antes de iniciar.');
  if (flags.has('renal') && to==='duloxetine') plan.notes.push('Com TFGe < 30, a duloxetina costuma ser evitada. Reveja a escolha antes de iniciar.');
  if (flags.has('renal') && to==='lithium') plan.notes.push('Com TFGe < 30, o lítio requer avaliação especializada para indicar e monitorar.');
  if (reason==='adverse') plan.notes.push('Revise se o efeito adverso pode reaparecer com o destino. Se houver toxicidade grave, mude para o fluxo de avaliação urgente.');
  return plan;
}

function antidepressantTransition({from,to,dose,months,flags}) {
  const a=drugs[from], b=drugs[to];
  const page={ssri:'spsSSRI',snri:'spsSNRI',tca:'spsTCA'};
  const ref=page[a.category]??({mirtazapine:'spsMirt',trazodone:'spsTraz'})[from];
  const result=(title,steps,kind='info')=>({title,kind,steps,refs:['maudsley','spsMonitor',...(ref?[ref]:[])],notes:[],alerts:[]});
  if (from==='fluoxetine' && (['ssri','snri'].includes(b.category) || ['clomipramine','vortioxetine'].includes(to))) {
    return result('Redução, retirada e intervalo de fluoxetina',[
      dose>20 ? 'A dose informada está acima de 20 mg/dia. O SPS sugere reduzir gradualmente até 20 mg/dia antes de suspender.' : 'A dose informada é de até 20 mg/dia. Planeje a suspensão conforme tolerância e apresentação.',
      to==='clomipramine' ? 'Após a última fluoxetina, o SPS descreve espera de 14 a 21 dias para clomipramina em dose baixa, sob revisão especializada.' : `Após a última fluoxetina, o SPS descreve em geral 4 a 7 dias antes de iniciar ${to==='vortioxetine'?'vortioxetina em dose baixa':'o próximo ISRS ou IRSN'}. Individualize por interações, fragilidade e tolerância.`,
      'Fluoxetina e norfluoxetina podem continuar interagindo por várias semanas. Confirme o plano e acompanhe retirada e recaída.',
    ],'warn');
  }
  if (from==='fluvoxamine'&&to==='agomelatine') return result('Redução e intervalo após fluvoxamina',[
    'Planeje reduzir e suspender a fluvoxamina. O SPS descreve espera de 4 dias após a última dose antes de iniciar agomelatina.',
    'Evite sobreposição por inibição de CYP1A2. Confira contraindicações hepáticas e transaminases antes de iniciar.',
  ],'warn');
  if (from==='clomipramine'||to==='clomipramine') return result('Troca sem sobreposição com clomipramina',[
    'Reduza o medicamento de origem e planeje a sequência conforme o par. Clomipramina é fortemente serotoninérgica.',
    'Verifique o intervalo e o impacto da inibição do metabolismo na bula ou na tabela consultada, especialmente com fluvoxamina, paroxetina e fluoxetina.',
  ],'warn');
  if (from==='fluvoxamine'&&to==='duloxetine' || from==='paroxetine'&&['duloxetine','venlafaxine'].includes(to)) {
    return result('Evite sobreposição e reveja o metabolismo',[
      'Planeje redução e término da origem. A inibição enzimática pode elevar a concentração do destino mesmo na transição.',
      'Use o protocolo específico para definir a primeira dose e o momento de início, após revisar fragilidade, função renal/hepática e demais interações.',
    ],'warn');
  }
  if (to==='vortioxetine'&&from!=='fluoxetine') {
    const risk=flags.has('withdrawal') || Number(months)>=12 || (['paroxetine','venlafaxine','desvenlafaxine'].includes(from) && Number(months)>=3);
    return result(risk?'Reduza a origem antes de iniciar vortioxetina':'Troca direta para vortioxetina pode ser considerada',[
      risk ? 'O histórico informado favorece uma redução individualizada da origem antes da última dose. Depois da suspensão, a vortioxetina pode ser iniciada em dose baixa no dia seguinte se o par e a tolerabilidade permitirem.' : 'Para ISRS diferentes de fluoxetina, o SPS informa que uma troca direta costuma ser possível: suspender a origem e iniciar vortioxetina em dose baixa no dia seguinte. A experiência é limitada e exige cautela com toxicidade serotoninérgica.',
      'Defina a dose inicial pela idade, fragilidade, interações e bula. Acompanhe sintomas de retirada, náusea, piora afetiva e sinais de toxicidade serotoninérgica.',
    ],risk?'warn':'info');
  }
  if (['ssri','snri'].includes(a.category)&&['ssri','snri'].includes(b.category)) {
    const risk=flags.has('withdrawal') || Number(months)>=12 || (['paroxetine','venlafaxine','desvenlafaxine'].includes(from) && Number(months)>=3);
    return result(risk?'Reduza a origem antes da transição':'Troca sequencial pode ser considerada',[
      risk?'A origem e o histórico informado favorecem redução antes da última dose. Defina etapas com a apresentação disponível e tolerância.':
        'O SPS admite troca sequencial em muitos pares ISRS/IRSN. Após a última dose da origem, o destino pode ser iniciado no dia seguinte se a avaliação do par, da tolerância e do contexto permitir.',
      'Confira o calendário, formulação, função renal e outros serotoninérgicos. Acompanhe sintomas de retirada, recaída e toxicidade serotoninérgica.',
    ],risk?'warn':'info');
  }
  if ((['ssri','snri'].includes(a.category)&&to==='mirtazapine') || (from==='mirtazapine'&&['ssri','snri'].includes(b.category))) {
    return result('Redução cruzada pode ser considerada',[
      'O SPS descreve uma transição cautelosa ao longo de 2 a 4 semanas para vários desses pares. Reduza a origem enquanto introduz o destino quando o risco permitir. Fragilidade, sedação ou retirada prévia podem pedir ritmo mais lento ou sequência sem sobreposição.',
      from==='fluvoxamine' ? 'A fluvoxamina pode elevar a exposição à mirtazapina durante a transição. Revise o esquema em particular, inclusive sedação e quedas.' : 'Revise vigília, marcha e sintomas de retirada. Se a origem for fluoxetina, considere a persistência da exposição.',
    ]);
  }
  return result('Confirme a estratégia específica para o par',[
    'O par exige leitura da bula ou da tabela direcional antes de escolher sobreposição. Em idosos, revisão de farmacocinética, carga anticolinérgica, sedação, QT e risco serotoninérgico orienta a decisão.',
    'Elabore as etapas usando dose atual, formulação disponível, tempo de uso e tolerabilidade. Combine retorno precoce após a mudança.',
  ],'warn');
}

function transitionTimeline(input,plan) {
  const {from,to,context,cog,dose,months,reason,formulation}=input;
  if(!drugs[from]||(!drugs[to]&&to!=='stop')||!transitionContexts[context]||!cognition[cog]||!(Number(dose)>0)||!Number.isFinite(Number(dose))||months===''||!Number.isFinite(Number(months))||!reason||!formulation) return [];
  const flags=input.flags??new Set();
  const fmt=value=>Number(value).toLocaleString('pt-BR',{maximumFractionDigits:4});
  const origin=`${fmt(dose)} mg/dia`;
  const targetValue=Number(input.targetDose);
  const target=Number.isFinite(targetValue)&&targetValue>0?`${fmt(targetValue)} mg/dia`:'Dose inicial a confirmar';
  const notStarted='Não iniciado';
  const off='Suspenso';
  const stage=(period,current,destination,action,monitor)=>({period,current,destination,action,monitor});
  const review='Reavaliar resposta, retirada, eventos adversos, adesão e segurança antes de avançar.';
  const baseline=stage('Antes da mudança',origin,notStarted,'Confirmar indicação, formulações, lista completa de medicamentos e a data da troca.','Registrar sintomas-alvo e medidas basais pertinentes ao par.');
  const a=drugs[from], b=drugs[to];

  if(flags.has('urgent')) return [stage('Agora',origin,notStarted,'Não montar calendário farmacológico antes da avaliação imediata.','Risco atual, toxicidade grave ou abstinência complicada têm prioridade.')];
  if(plan.title==='Resolva as interações do esquema de destino'||plan.title==='Reveja a segurança do medicamento de destino') return [baseline,stage('Após resolver o bloqueio',origin,notStarted,'Escolher um destino seguro e então recalcular a sequência.','Documentar a interação, contraindicação ou vulnerabilidade que impediu o plano.')];

  if(plan.title==='Redução, retirada e intervalo de fluoxetina') {
    const wait=to==='clomipramine'?'14–21 dias':'4–7 dias';
    const first=Number(dose)>20?stage('Etapa inicial', '20 mg/dia',notStarted,'Reduzir gradualmente a fluoxetina até 20 mg/dia; o ritmo depende da apresentação e da tolerância.','Vigiar piora afetiva e efeitos de retirada, embora a meia-vida longa reduza oscilações abruptas.') : baseline;
    return [first,stage(`Após a última dose · aguardar ${wait}`,off,notStarted,'Manter o intervalo sem sobreposição indicado para o destino.','Revisar interações persistentes da fluoxetina e da norfluoxetina.'),stage('Após o intervalo',off,target,`Iniciar ${drugs[to].name} na dose baixa confirmada para o paciente.`,review),stage('7–14 dias após o início',off,target,'Manter ou ajustar somente após avaliar tolerabilidade e resposta.','Pesquisar toxicidade serotoninérgica, efeitos adversos e recaída.')];
  }
  if(from==='fluvoxamine'&&to==='agomelatine') return [baseline,stage('Após reduzir e suspender',off,notStarted,'Aguardar 4 dias sem sobreposição.','Confirmar transaminases e ausência de contraindicação hepática.'),stage('Após 4 dias',off,target,'Iniciar agomelatina na dose definida.','Reavaliar tolerabilidade, sono, humor e função hepática conforme protocolo.')];
  if(from==='tranylcypromine'&&b&&isAntidepressant(to)) return [baseline,stage('Após redução e suspensão',off,notStarted,'Aguardar em geral 14 dias antes de muitos antidepressivos; confirmar o intervalo específico do destino.','Manter restrições e revisar todos os serotoninérgicos durante o washout.'),stage('Após o intervalo confirmado',off,target,`Iniciar ${b.name} na dose definida pela equipe.`,review)];
  if(to==='tranylcypromine') {
    const wait=from==='fluoxetine'?'5–6 semanas':'Intervalo específico do fármaco de origem';
    return [baseline,stage(`Após retirada · ${wait}`,off,notStarted,'Não sobrepor. Confirmar que medicamentos, suplementos e substâncias contraindicadas foram retirados pelo tempo necessário.','Monitorar pressão, retirada e piora clínica durante o washout.'),stage('Após liberação da equipe',off,target,'Iniciar tranilcipromina com as orientações alimentares e de interação.','Acompanhar PA, ortostase e sinais de crise hipertensiva ou toxicidade serotoninérgica.')];
  }

  if(isAntidepressant(from)&&to==='vortioxetine'&&from!=='fluoxetine') {
    const taper=flags.has('withdrawal')||Number(months)>=12||(['paroxetine','venlafaxine','desvenlafaxine'].includes(from)&&Number(months)>=3);
    if(taper) return [baseline,stage('Etapa de redução',`Redução individualizada a partir de ${origin}`,notStarted,'Definir degraus compatíveis com a apresentação e pausar se houver retirada importante.','Vigiar tontura, sintomas gripais, ansiedade, insônia e piora depressiva.'),stage('Dia após a última dose',off,target,'Iniciar vortioxetina em dose baixa se a reavaliação confirmar segurança.','Pesquisar náusea, retirada, piora clínica e toxicidade serotoninérgica.'),stage('7–14 dias',off,target,'Manter ou ajustar apenas após reavaliação.','Avaliar tolerabilidade, adesão, risco e sintomas-alvo.')];
    return [baseline,stage('Dia seguinte à última dose',off,target,'Iniciar vortioxetina em dose baixa, sem sobreposição, se a avaliação do par confirmar a troca direta.','Vigiar retirada, náusea, piora clínica e toxicidade serotoninérgica.'),stage('7–14 dias',off,target,'Manter ou ajustar apenas após reavaliação.','Avaliar tolerabilidade, adesão, risco e sintomas-alvo.')];
  }
  if(['ssri','snri'].includes(a.category)&&b&&['ssri','snri'].includes(b.category)) {
    const taper=flags.has('withdrawal')||Number(months)>=12||(['paroxetine','venlafaxine','desvenlafaxine'].includes(from)&&Number(months)>=3);
    if(taper) return [baseline,stage('Etapa de redução',`Redução individualizada a partir de ${origin}`,notStarted,'Definir degraus pela apresentação disponível e pela tolerância; não há um percentual universal para este caso.','Vigiar retirada e piora afetiva antes de avançar.'),stage('Dia após a última dose',off,target,`Iniciar ${b.name} se o par permitir troca sequencial.`,review),stage('7–14 dias',off,target,'Reavaliar antes de qualquer titulação adicional.','Pesquisar retirada, recaída e toxicidade serotoninérgica.')];
    return [baseline,stage('Dia seguinte à última dose',off,target,`Iniciar ${b.name}, sem sobreposição, se a avaliação individual confirmar a troca sequencial.`,review),stage('7–14 dias',off,target,'Reavaliar antes de aumentar ou reduzir novamente.','Pesquisar retirada, recaída e toxicidade serotoninérgica.')];
  }
  if((['ssri','snri'].includes(a.category)&&to==='mirtazapine')||(from==='mirtazapine'&&b&&['ssri','snri'].includes(b.category))) return [baseline,stage('Semanas 1–2',`Redução progressiva a partir de ${origin}`,target,'Iniciar o destino em dose baixa e reduzir a origem se sedação, interações e risco serotoninérgico permitirem a sobreposição.','Revisar vigília, marcha, ortostase, sono e retirada.'),stage('Semanas 3–4',off,target,'Concluir a retirada somente se a transição estiver tolerada; alongar ou pausar quando necessário.',review)];

  if(to==='stop'&&context==='bpsd'&&isAntipsychotic(from)&&Number(months)>=3&&flags.has('bpsdStable')) {
    const lower=fmt(Number(dose)*.5), upper=fmt(Number(dose)*.75);
    return [baseline,stage('Semanas 1–2',`${lower}–${upper} mg/dia`,notStarted,'Reduzir 25–50% da dose inicial, escolhendo um valor que a apresentação forneça com precisão.','Cuidador acompanha o sintoma-alvo, sono, marcha, agitação e psicose.'),stage('Semanas 3–4', 'Nova redução de 25–50% da dose vigente',notStarted,'Avançar apenas se não houver recorrência clinicamente relevante; pausar ou retornar ao último degrau tolerado se necessário.','Diferenciar rebote, recaída e novo gatilho clínico.'),stage('Após estabilidade no menor degrau',off,notStarted,'Suspender e manter seguimento combinado.','Reavaliar precocemente e documentar o plano se o sintoma retornar.')];
  }
  if(to==='stop'&&from==='lithium') return [baseline,stage('Ao longo de ≥4 semanas, preferencialmente até 3 meses','Redução progressiva individualizada',notStarted,'Dividir a retirada em etapas compatíveis com a formulação e o risco de recaída.','Monitorar sinais de mania e depressão em cada etapa.'),stage('Após a última dose',off,notStarted,'Manter vigilância por pelo menos 3 meses.','Reavaliar rapidamente redução da necessidade de sono, aceleração, impulsividade ou piora depressiva.')];
  if(isHypnotic(from)&&a.category==='benzo'&&(Number(months)>=1||flags.has('withdrawal'))) {
    const lower=fmt(Number(dose)*.9), upper=fmt(Number(dose)*.95);
    return [baseline,stage('Primeiras 2–4 semanas',`${lower}–${upper} mg/dia`,notStarted,'Reduzir inicialmente cerca de 5–10%, se a apresentação permitir, e adaptar à tolerância.','Rever sono, ansiedade, marcha, tremor, confusão e sinais de abstinência.'),stage('Etapas seguintes · a cada 2–4 semanas','Nova redução de 5–10% da dose vigente',notStarted,'Repetir com reduções menores perto do fim; pausar quando necessário.','História de convulsão ou abstinência grave pode exigir ambiente monitorado.'),stage('Após o último degrau',off,to==='stop'?notStarted:target,to==='stop'?'Manter medidas não farmacológicas e seguimento.':'A indicação do destino deve ser definida separadamente; não fazer substituição automática por outro sedativo.',review)];
  }
  if(to==='stop') return [baseline,stage('Primeira etapa',`Redução individualizada a partir de ${origin}`,notStarted,'Definir o primeiro degrau pela indicação, tempo de uso, formulação e risco de retirada.','Reavaliar antes de cada nova redução.'),stage('Após o menor degrau tolerado',off,notStarted,'Suspender se o quadro permanecer estável.','Manter plano de retorno se houver retirada ou recaída.')];

  return [baseline,stage('Início do destino',`Manter ou reduzir ${origin} conforme a estratégia específica do par`,target,`Iniciar ${b?.name??'o destino'} somente depois de confirmar se o par permite sobreposição.`,review),stage('Retirada da origem',off,target,'Definir a data de suspensão com base na formulação, farmacocinética e resposta ao destino.','Reavaliar quedas, ortostase, sedação, sintomas motores, retirada e recaída.')];
}
