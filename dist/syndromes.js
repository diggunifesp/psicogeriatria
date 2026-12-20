function planBpsd(state,{banner,option,note,cite}) {
  const {cognition:cog,subtype,safety:s,behaviors=new Set()}=state;
  cite('nice','ccsBpsd');
  if (!isDementia(cog)) {
    banner('Selecione o tipo de demência','As opções para BPSD variam com a etiologia. Com cognição preservada ou comprometimento leve, investigue outras causas para o comportamento.');
    return;
  }
  const alz=cog==='alzheimer', lbd=isLewy(cog), ftd=cog==='ftd';
  const selected=[...new Set([subtype,...behaviors])].filter(id=>bpsdClusters[id]);
  banner('Tratamentos farmacológicos por comportamento',
    'Os cartões já mostram as opções aplicáveis ao tipo de demência. As condições para considerar cada medicamento aparecem no próprio cartão. Marque os critérios clínicos para atualizar a ordem.',
    lbd||s.has('severe')?'warn':'info');
  if (!s.has('reviewed')) note('Antes de iniciar tratamento, reveja e trate fatores como dor, retenção urinária, constipação e efeitos de medicamentos. Mantenha intervenções ambientais e psicossociais dirigidas ao alvo.');
  if (lbd) {
    cite('pd','dlb');
    note('Em Lewy/Parkinson, avalie disautonomia, alucinações toleradas e medicamentos dopaminérgicos. Antipsicóticos podem provocar sensibilidade grave.');
  }
  if (ftd) cite('ftd');

  for (const target of selected) {
    const severe=target===subtype&&s.has('severe');
    const requirements={
      persistent:['Confirmar intensidade e persistência deste sintoma',s.has('persistent')||severe],
      severe:['Confirmar risco de dano ou sofrimento grave neste alvo',severe],
      refractory:['Confirmar falha ou intolerância às opções anteriores para este alvo',target===subtype&&s.has('refractory')],
      depression:['Confirmar depressão moderada a grave ou outra indicação independente',s.has('depressionConfirmed')],
      psychosisLink:['Confirmar que a psicose está contribuindo para a agitação',false],
      anxietyDiagnosis:['Confirmar transtorno ansioso concomitante e indicação independente',false],
    };
    const choose=(id,reason,tier=0,{requires=[],specialist=false}={})=>{
      const pending=s.has('reviewed')?[]:['Rever gatilhos e intervenções já realizadas'];
      for(const key of requires) {
        const [label,met]=requirements[key];
        if(!met) pending.push(label);
      }
      option(id,reason,tier,{target:bpsdClusters[target],pending,apUse:specialist?'specialist':undefined});
    };

    switch (target) {
      case 'agitation':
        if (ftd) {
          choose('trazodone','Alternativa para inquietação motora ou irritabilidade na demência frontotemporal. Evidência de ensaio pequeno e consenso. Pondere ortostase e sonolência.',0,{requires:['persistent']});
          choose('quetiapine','Opção especializada para agressividade com risco relevante na demência frontotemporal. A evidência é sobretudo de consenso.',2,{requires:['severe'],specialist:true});
        }
        if (alz) {
          choose('citalopram','Opção off-label para agitação moderada persistente no Alzheimer. Na agitação grave, considerar quando outras opções forem inadequadas. Revise ECG e sódio. A evidência em doses geriátricas tem limitações.',severe?1:0,{requires:['persistent']});
          choose('brexpiprazole','Opção para agitação grave persistente no Alzheimer com suporte de ensaios e aprovação nos EUA. Uso off-label segundo a bula brasileira consultada. Pondere risco cerebrovascular, mortalidade e acesso.',1,{requires:['severe']});
          cite('brexBr','brexUs');
        }
        if (alz||cog==='vascular') {
          choose('risperidone','Pode reduzir agressividade grave a curto prazo. Na demência vascular, pondere especialmente o risco cerebrovascular e a aplicabilidade da evidência. Reveja sinais extrapiramidais.',0,{requires:['severe']});
          choose('aripiprazole','Opção para agitação grave conforme diretriz canadense. Acatisia pode se manifestar como piora aparente da agitação.',1,{requires:['severe']});
          choose('quetiapine','Alternativa na agitação grave refratária ou quando outras opções são mal toleradas. Evidência mais limitada, com risco de sedação e ortostase.',2,{requires:['severe','refractory']});
          choose('carbamazepine','Alternativa off-label para agitação grave refratária, com evidência muito limitada. Revise interações, sódio e hemograma.',3,{requires:['severe','refractory']});
        }
        if (lbd) {
          choose('rivastigmine','Quando alucinações ou delírios contribuem para a agitação, reveja a indicação e a otimização do tratamento cognitivo. O alvo aqui é a psicose associada.',1,{requires:['psychosisLink']});
          note('Se o alvo é agitação associada a alucinações ou delírios, inclua Alucinações ou delírios para ver as demais opções específicas de Lewy/Parkinson.');
        }
        break;
      case 'psychosis':
        if (lbd) {
          choose('rivastigmine','Inibidor da colinesterase. Em Lewy, a otimização do tratamento cognitivo pode ajudar nas alucinações e nos delírios. Reveja pulso, peso e tolerância.');
          if (cog==='lewy') choose('donepezil','Alternativa para o tratamento cognitivo na demência com corpos de Lewy. Pode ajudar nas alucinações. Reveja síncope, QT e peso.',1);
          choose('quetiapine','Discussão especializada quando a psicose traz sofrimento grave ou risco. Perfil motor relativamente mais favorável, com evidência limitada e risco de ortostase e mortalidade.',2,{requires:['severe'],specialist:true});
          if (cog==='parkinson') choose('clozapine','Opção especializada na psicose da doença de Parkinson quando a conduta padrão falhou. Exige hemograma, neutrófilos e monitorização específica.',2,{requires:['severe','refractory'],specialist:true});
        } else if (alz||cog==='vascular') {
          choose('citalopram','A diretriz canadense admite discussão na psicose moderada relacionada à demência, com evidência baixa. Uso off-label. Reveja QT e sódio.',1,{requires:['persistent']});
          choose('risperidone','Pode ser discutida por tempo limitado na psicose grave. Defina alvo observável e reavalie risco motor e cerebrovascular.',0,{requires:['severe']});
          choose('aripiprazole','Alternativa com apoio condicional na psicose grave da demência. Acompanhe acatisia, marcha e risco cerebrovascular.',1,{requires:['severe']});
        } else if (ftd) choose('quetiapine','Pode ser discutida na psicose grave da demência frontotemporal com a equipe. O suporte vem principalmente de consenso.',1,{requires:['severe'],specialist:true});
        break;
      case 'disinhibition':
      case 'repetitive':
        if (ftd) {
          choose('sertraline','ISRS discutido em consenso na demência frontotemporal para compulsões, perseveração ou desinibição. A evidência varia conforme o alvo.');
          choose('escitalopram','Alternativa serotoninérgica selecionada para comportamentos repetitivos ou perda de controle na DFT. Suporte de consenso. Reveja QT.',1);
          if (target==='disinhibition') choose('trazodone','Pode ser considerada se houver irritabilidade ou inquietação associada. Pondere sedação e ortostase.',2);
        } else note('Desinibição ou repetição fora da DFT: adapte estímulos, rotina e supervisão. Se houver risco sexual ou físico persistente, defina um plano individual com a equipe.');
        break;
      case 'apathy':
        if (alz||ftd) {
          if (alz) cite('admet');
          choose('methylphenidate',alz
            ? 'O ADMET 2 apoia discussão off-label em apatia persistente no Alzheimer em pacientes selecionados. Exclua depressão, sedação e psicose. Monitorize PA, pulso e peso.'
            : 'Consenso de especialistas cita uso selecionado na apatia da demência frontotemporal. Evidência limitada. Exclua depressão, psicose e agitação relevante. Monitorize PA, pulso e peso.',1,{requires:['persistent']});
        }
        note('Para apatia, acompanhe um alvo de iniciativa ou participação. Diferencie de depressão e sedação.');
        break;
      case 'mood':
        choose('sertraline','Opção para episódio depressivo moderado a grave com indicação de antidepressivo após medidas psicossociais. Priorize revisão de sódio e tolerabilidade.',0,{requires:['depression']});
        choose('escitalopram','Alternativa para episódio depressivo estabelecido. Revise QT, eletrólitos e interações.',1,{requires:['depression']});
        choose('mirtazapine','Alternativa se houver depressão confirmada com perda de apetite ou insônia. Pondere sonolência diurna e quedas.',1,{requires:['depression']});
        cite('dep');
        break;
      case 'fear':
        if (!lbd) choose('citalopram','Opção condicional da diretriz canadense para ansiedade moderada a grave na demência. Evidência baixa. Revise QT e sódio.',0,{requires:['persistent']});
        else choose('sertraline','Pode ser discutida se houver transtorno ansioso concomitante, com extrapolação dos dados de ansiedade em idosos. Em Lewy/Parkinson, reveja flutuações, sintomas autonômicos e tolerabilidade.',1,{requires:['anxietyDiagnosis']});
        if(lbd) cite('anxiety');
        break;
      case 'nighttime':
        if (ftd) choose('mirtazapine','Consenso de especialistas cita discussão para inquietação noturna na demência frontotemporal. Evidência limitada. Avalie sonolência diurna, peso e quedas.',2,{requires:['persistent']});
        note('Inquietação noturna ou perambulação: procure dor, noctúria, apneia, insônia e inversão sono–vigília. Se houver transtorno de sono coexistente, selecione Distúrbios do sono para ver tratamentos dirigidos.');
        break;
    }
  }
  note('Para antipsicóticos em BPSD, confirme risco de dano ou sofrimento grave por agitação, alucinações ou delírios. Registre o alvo, discuta risco de AVC e mortalidade e reavalie até 6 semanas ou antes.');
}

function planSleep(state,{banner,option,note,cite}) {
  const {subtype,cognition:cog,safety:s,targets:t,risks:r}=state;
  const dementia=isDementia(cog);
  const conditional=s.has('refractory');
  if(subtype.startsWith('hypersomnia')) {
    planHypersomnolence(state,{banner,option,note,cite});
    return;
  }
  if(r.has('mania')&&subtype.startsWith('insomnia')){
    banner('Avalie redução da necessidade de sono e sintomas mistos','Energia elevada apesar de dormir pouco, impulsividade ou aceleração podem sinalizar episódio de humor. Avalie a fase e a urgência antes de tratar como insônia primária.','warn');
    cite('bipolar');
    return;
  }
  if (subtype.startsWith('rem')) {
    cite('remGuide');
    note('Previna lesões: retire objetos perigosos, proteja o entorno da cama e considere dormir separado em episódios graves. Vídeo-polissonografia ajuda a confirmar sono REM sem atonia e excluir mimetizadores.');
    if (subtype==='rem') {
      banner('Confirme o transtorno comportamental do sono REM','Investigue encenação de sonhos, apneia, outros tipos de parassonia e relação com medicamentos. Escolha a apresentação confirmada para comparar terapias direcionadas.');
      return;
    }
    if (subtype==='remMedication') {
      banner('Reveja o medicamento possivelmente associado','A AASM sugere descontinuação do agente causal quando isso é seguro. Considere cronologia e risco de recaída ao reduzir ou trocar um antidepressivo. Se os episódios persistirem, reavalie causas e repercussão.','warn');
      note('Discuta o ajuste com o prescritor. A melhora pode demorar e a persistência pode indicar TCSREM independente.');
      return;
    }
    if (subtype==='remIsolated'&&isLewy(cog)) {
      banner('Reclassifique o contexto do TCSREM','Em Parkinson ou demência por corpos de Lewy, selecione TCSREM secundário à sinucleinopatia para ver as opções aplicáveis.');
      return;
    }
    const descriptions={
      remIsolated:'TCSREM isolado',remSynuclein:'TCSREM associado a sinucleinopatia',remMci:'TCSREM com comprometimento cognitivo leve',
    };
    banner(descriptions[subtype],'As opções farmacológicas da AASM são condicionais. A decisão depende de risco de lesões, intensidade dos episódios, função motora e risco de sedação.');
    option('melatonin','Melatonina de liberação imediata. Opção condicional para TCSREM no adulto, com atenção à formulação, qualidade e vigília diurna.');
    option('clonazepam','Opção condicional quando episódios relevantes persistem ou há risco de lesão. Em idosos, pondere quedas, cognição, dependência e apneia.',1);
    if (subtype==='remIsolated') {
      option('pramipexole','Opção condicional selecionada, particularmente se a polissonografia mostrar muitos movimentos periódicos. Pondere impulsividade, ortostase e alucinações.',2);
      note('No TCSREM isolado, combine seguimento neurológico conforme avaliação e converse sobre os possíveis sintomas motores, cognitivos ou autonômicos ao longo do tempo.');
    }
    if (subtype==='remMci'||(subtype==='remSynuclein'&&conditional&&cog==='parkinson')) {
      option('rivastigmine',subtype==='remMci'
        ? 'AASM sugere rivastigmina transdérmica em TCSREM isolado com comprometimento cognitivo leve. Evidência limitada, sobretudo em casos refratários.'
        : 'AASM sugere rivastigmina transdérmica na doença de Parkinson com TCSREM em casos selecionados, especialmente refratários. A evidência específica é para Parkinson.',2);
    }
    if (subtype==='remSynuclein') note('A individualização na sinucleinopatia inclui marcha, disautonomia, apneia e alucinações. A indicação de rivastigmina para TCSREM não se transfere automaticamente a todas as sinucleinopatias.');
    return;
  }

  if (subtype==='apnea') {
    cite('pap','insomnia');
    banner('Confirme e trate a apneia obstrutiva','Encaminhe para avaliação diagnóstica conforme probabilidade clínica. Para apneia confirmada com indicação, discuta PAP e estratégias para adesão. Insônia comórbida também pode requerer TCC-I.');
    note('Investigue sonolência, risco ao dirigir, álcool, opioides e outros sedativos. Hipnóticos não tratam a obstrução.');
    return;
  }
  if (subtype==='rls') {
    cite('rls');
    banner('Trate ferro baixo e os sintomas de pernas inquietas','Confirme urgência de mover as pernas, piora no repouso e à noite e alívio com movimento. Revise ferritina, saturação de transferrina, medicamentos e apneia.');
    option('gabapentin','Recomendação da AASM em adultos. Revise função renal, marcha e sedação.',1);
    option('pregabalin','Recomendação da AASM em adultos. Pondere edema, sonolência e risco respiratório.',1);
    option('ferrous','Se os índices de ferro indicarem, discuta reposição. A escolha entre via oral e parenteral depende dos exames, absorção e tolerância.',0);
    note('A diretriz sugere evitar agonistas dopaminérgicos como rotina para pernas inquietas pelo risco de augmentação. Contextos selecionados podem exigir discussão individualizada.');
    return;
  }
  if (['circadian','advanced','delayed'].includes(subtype)) {
    cite('circadian');
    banner('Ajuste o horário do relógio biológico','Use diário de sono para distinguir inversão irregular, fase avançada e fase atrasada. O horário da intervenção importa.');
    if (subtype==='delayed'&&!dementia) option('melatonin','Melatonina estrategicamente temporizada pode ser discutida na fase atrasada em adultos. O horário depende do padrão de sono e do objetivo de adiantar a fase.',1);
    if (subtype==='advanced') note('Na fase avançada, a AASM sugere luz no início da noite. Individualize o horário conforme o diário e as comorbidades.');
    if (subtype==='circadian') note('Para ritmo irregular, estruture horários, exposição à luz durante o dia e atividade. Em demência, apoie o cuidador e monitore repercussão diurna.');
    return;
  }

  cite('insomnia','anvisaSleep','brSleep');
  if (dementia) {
    cite('sleep','nice');
    banner('Insônia na demência: gatilhos, rotina e impacto diurno','Priorize rotina diurna, luz, atividade, manejo de dor/noctúria, ajuste de medicamentos e investigação de apneia.');
    if (cog==='alzheimer'&&conditional) {
      cite('alzSleep');
      option('lemborexant','Discussão especializada após medidas não farmacológicas. Há ensaio com suvorexanto em Alzheimer, mas a extrapolação para lemborexante é incerta. Confirme indicação, vigília e risco de quedas.',2);
    }
    if(cog==='alzheimer') note('O NICE orienta a não oferecer melatonina para insônia no Alzheimer. A melatonina de liberação imediata no TCSREM é uma indicação distinta.');
    return;
  }

  banner('TCC-I e farmacoterapia conforme a apresentação','Ofereça terapia cognitivo-comportamental para insônia. Se houver indicação de tratamento farmacológico de curto prazo, use o padrão de início ou manutenção para orientar a escolha.');
  option('lemborexant','Registrado no Brasil para dificuldade de início ou manutenção do sono. Reveja sonolência, risco respiratório, interações CYP3A e queda.');
  if (['insomniaMaintenance','insomniaMixed'].includes(subtype)) {
    option('doxepinLow','Alternativa para manutenção do sono em doses de 3 a 6 mg. Evite extrapolar para doses antidepressivas.',1);
  }
  if (subtype==='insomniaComorbid') {
    note('Trate o transtorno associado em paralelo. Se houver depressão com perda de apetite e insônia, compare opções antidepressivas no cenário de depressão. Para dor neuropática, ajuste o tratamento analgésico e avalie repercussão no sono.');
    if(s.has('depressionConfirmed')&&(t.has('appetite')||t.has('insomnia'))) {
      cite('dep','mirt');
      option('mirtazapine','Se houver indicação de antidepressivo, pode atuar no episódio depressivo e favorecer sono ou apetite. Pondere sonolência residual e quedas.',1);
    }
    if(t.has('pain')) {
      cite('pain');
      option('gabapentin','Opção pelo alvo de dor neuropática quando ela interfere no sono. Ajuste à função renal e reveja sonolência, quedas e depressores do SNC.',2);
      option('pregabalin','Alternativa pelo alvo de dor neuropática, com atenção a edema, função renal, marcha e depressores do SNC.',2);
    }
  }
  if(conditional) {
    option('eszopiclone','Alternativa excepcional de curto prazo citada em diretriz de adultos. Beers recomenda evitar em idosos; discuta apenas após revisar alternativas e vulnerabilidades, com plano de retirada.',3);
    if(subtype==='insomniaOnset'||subtype==='insomniaMixed') option('zolpidem','Alternativa excepcional para insônia com dificuldade de início, com riscos geriátricos relevantes. Pondere quedas e comportamentos complexos do sono.',3);
  }
  note('Para insônia crônica, a diretriz VA/DoD desaconselha benzodiazepínicos, trazodona e antipsicóticos. Nos idosos, Beers recomenda evitar também as drogas Z.');
}
