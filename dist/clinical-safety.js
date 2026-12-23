// Exclusion distinguishes a product restriction from a strong clinical avoidance.
const riskRules = {
  seizure:[
    ['contra','bupropion','Contraindicado em transtorno convulsivo.'],
    ['avoid','clomipramine clozapine methylphenidate','Alto risco convulsivo exige avaliação específica antes desta opção.'],
  ],
  eating:[['contra','bupropion','Contraindicado se houver história de anorexia ou bulimia.']],
  kidney:[
    ['avoid','duloxetine','Com TFGe <30, evitar a duloxetina.'],
    ['avoid','lithium','Com TFGe <30, o manejo do lítio exige avaliação especializada para indicar e monitorar.'],
  ],
  liver:[
    ['contra','duloxetine valproate agomelatine','Hepatopatia importante pode contraindicar conforme bula e gravidade.'],
    ['avoid','sertraline lemborexant esketamine ketamine carbamazepine tranylcypromine diazepam flurazepam','Hepatopatia importante exige revisão da indicação e da exposição antes de discutir a opção.'],
  ],
  qt:[
    ['contra','citalopram escitalopram ziprasidone','Evitar com QT prolongado conhecido conforme bula e contexto.'],
    ['avoid','haloperidol amitriptyline nortriptyline imipramine clomipramine amisulpride sulpiride chlorpromazine levomepromazine','Evitar neste cenário pelo risco de QT e arritmia.'],
  ],
  angle:[
    ['contra','doxepinLow','Contraindicado em glaucoma de ângulo estreito não tratado.'],
    ['avoid','amitriptyline nortriptyline imipramine clomipramine paroxetine chlorpromazine levomepromazine clozapine olanzapine methylphenidate','Glaucoma de ângulo estreito não tratado requer alternativa ou revisão oftalmológica conforme a bula.'],
  ],
  retention:[
    ['contra','doxepinLow','Contraindicado em retenção urinária grave.'],
    ['avoid','amitriptyline nortriptyline imipramine clomipramine paroxetine chlorpromazine levomepromazine clozapine olanzapine','Carga anticolinérgica pode agravar retenção urinária.'],
  ],
  cardiac:[
    ['avoid','amitriptyline nortriptyline imipramine clomipramine methylphenidate ziprasidone haloperidol tranylcypromine ketamine esketamine','Cardiopatia instável, IAM recente ou arritmia grave exige reavaliar a segurança antes do uso.'],
  ],
  brady:[['avoid','donepezil rivastigmine galantamine lithium','Bradicardia sintomática ou bloqueio importante requer avaliação antes de iniciar ou aumentar.']],
  respiratory:[
    ['avoid','@benzo @z gabapentin pregabalin lemborexant doxepinLow ketamine esketamine','Risco respiratório relevante. Avaliar sono e função respiratória antes de considerar este agente.'],
  ],
  opioids:[['avoid','@benzo @z gabapentin pregabalin','Associação a opioides ou outros depressores do SNC aumenta o risco de sedação e depressão respiratória.']],
  narcolepsy:[['contra','lemborexant','Antagonista de orexina contraindicado na narcolepsia.']],
  parasomnia:[['contra','@z','História de comportamento complexo após droga Z afasta essa classe no cenário.']],
  sodiumActive:[
    ['avoid','@ssri @snri carbamazepine oxcarbazepine vortioxetine vilazodone','Hiponatremia ativa ou SIADH medicamentosa pede avaliação causal e estabilização antes de iniciar um agente associado.'],
  ],
  pressure:[['avoid','methylphenidate venlafaxine desvenlafaxine bupropion ketamine esketamine tranylcypromine','Pressão não controlada muda a segurança. Reavaliar após controle pressórico.']],
  aneurysm:[['contra','esketamine','Contraindicado em doença vascular aneurismática, MAV ou história de hemorragia intracerebral conforme bula.']],
  mania:[['avoid','@ssri @snri @tca @maoi @atypical @nmda methylphenidate','Mania/hipomania atual ou sintomas mistos mudam a estratégia e exigem tratar a fase.']],
  marrow:[['avoid','clozapine carbamazepine','Neutropenia ou depressão medular importante requer avaliação e revisão do protocolo.']],
  maoi:[['contra','@ssri @snri @tca @atypical buspirone tranylcypromine methylphenidate doxepinLow','Rever contraindicação por IMAO/linezolida e o intervalo específico antes de iniciar.']],
  falls:[['avoid','@tca @benzo @z','Quedas ou ortostase tornam essa classe uma opção a evitar neste cenário, conforme avaliação geriátrica.']],
};
const cognitiveRules = [
  ['dementia','@tca paroxetine @z','Demência e carga anticolinérgica ou sedativa elevam o risco de confusão e perda funcional.'],
  ['lewy','@ap1 risperidone aripiprazole brexpiprazole olanzapine ziprasidone lurasidone paliperidone amisulpride','Sensibilidade motora em Lewy/Parkinson. Prefira alternativas específicas com avaliação especializada.'],
  ['ftd','donepezil rivastigmine galantamine','Inibidores da acetilcolinesterase não são recomendados para demência frontotemporal.'],
];
const specialRisks = {
  seizure:['bula','maudsley'], eating:['bula','maudsley'], liver:['bula','zoloft','maudsley'], qt:['bula','beers'],
  angle:['bula','doxlabel','beers'], retention:['bula','doxlabel','beers'], cardiac:['beers','bula','admet'], kidney:['beers','niceBip'],
  brady:['nice','beers','bula'], respiratory:['insomnia','remGuide','rls'], opioids:['beers','rls'],
  narcolepsy:['bula','anvisaSleep'], parasomnia:['insomnia','bula'], sodiumActive:['siadh','maudsley'],
  pressure:['bula','spravato','admet'], aneurysm:['spravato','bula'], mania:['bipolar','bula'], marrow:['pcdtCloz','bula'], maoi:['spsMAOI','bula'], falls:['beers'],
};
function riskMatches(id,group) {
  const matches=group.split(' ');
  return matches.includes(id)||matches.includes('@'+drugs[id].category);
}
function modeledExclusions(id,cog) {
  const entries=[];
  for (const [risk,rules] of Object.entries(riskRules)) {
    for (const [level,group,reason,refs] of rules) if (riskMatches(id,group)) entries.push({risk,level,reason,refs:refs??specialRisks[risk]});
  }
  for (const [profile,group,reason] of cognitiveRules) {
    if (riskMatches(id,group) && (!cog || (profile==='dementia' ? isDementia(cog) : profile==='lewy' ? isLewy(cog) : cog===profile))) {
      entries.push({cog:profile,level:'avoid',reason,refs:['nice','beers','dlb']});
    }
  }
  return entries;
}
function medicationExclusions(id,cog,selected,context={}) {
  const blocks=modeledExclusions(id,cog).filter(item=>item.cog ? Boolean(cog) : selected.has(item.risk));
  if (context.activePsychosis && ['methylphenidate','pramipexole'].includes(id)) {
    blocks.push({level:'avoid',reason:'Psicose concomitante pode piorar com essa opção.',refs:['admet','remGuide']});
  }
  if (context.activeAgitation && id==='methylphenidate') {
    blocks.push({level:'avoid',reason:'Agitação clinicamente relevante limita a extrapolação do estudo de apatia.',refs:['admet']});
  }
  if (isLewy(cog) && id==='quetiapine' && context.apUse!=='specialist') {
    blocks.push({level:'avoid',reason:'Em Lewy/Parkinson, quetiapina só entra na discussão especializada de psicose selecionada.',refs:['nice','pd','dlb']});
  }
  return blocks;
}
function medicationPrecautions(id,selected,cog) {
  const d=drugs[id], tags=[];
  const [,, , ,ortho,qt,anticholinergic]=d.profile??[];
  if(selected.has('qt')&&qt) tags.push('Rever ECG e eletrólitos');
  if(selected.has('kidney')&&['gabapentin','pregabalin','pramipexole','risperidone','paliperidone','amisulpride','sulpiride','lurasidone','desvenlafaxine','venlafaxine','galantamine'].includes(id)) tags.push('Revisar ajuste renal e indicação');
  if(id==='memantine'&&selected.has('kidney')) tags.push('Calcular ClCr e ajustar dose');
  if(id==='memantine'&&selected.has('liver')) tags.push('Evitar na insuficiência hepática grave');
  if(id==='memantine'&&selected.has('falls')) tags.push('Monitorar tontura e marcha');
  if(selected.has('kidney')&&['modafinil','lisdexamfetamine'].includes(id)) tags.push('Rever função renal, dados de segurança e limites de dose');
  if(selected.has('liver')&&id==='modafinil') tags.push('Reduzir dose na insuficiência hepática grave');
  if(selected.has('liverMild')&&['sertraline','duloxetine','agomelatine','citalopram','escitalopram','venlafaxine','trazodone'].includes(id)) tags.push('Rever dose e bula na doença hepática');
  if(selected.has('liver')&&['mirtazapine','citalopram','escitalopram','vortioxetine','trazodone','brexpiprazole','clozapine','quetiapine','aripiprazole','lurasidone','clonazepam','galantamine'].includes(id)) tags.push('Revisar função hepática e limites de dose');
  if(selected.has('falls')&&ortho) tags.push('Risco de ortostase');
  if(selected.has('poly')&&anticholinergic) tags.push('Rever carga anticolinérgica cumulativa');
  if((isDementia(cog)||selected.has('stroke'))&&['ap1','ap2'].includes(d.category)) tags.push('Rever risco de AVC e mortalidade');
  return tags;
}
