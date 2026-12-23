const INTERACTION_DISCLAIMER = 'Aviso: ferramenta de apoio à decisão clínica destinada a médicos. Não substitui o julgamento clínico individualizado, a avaliação presencial, a bula vigente nem a revisão completa das interações.';

const INTERACTION_SEVERITY = {
  critical:{id:'critical',label:'Crítica / Evitar',rank:0},
  moderate:{id:'moderate',label:'Moderada / Monitorar',rank:1},
  cumulative:{id:'cumulative',label:'Atenção cumulativa',rank:2},
};

const INTERACTION_CO_MEDICATIONS = [
  {id:'ibuprofen',name:'Ibuprofeno',group:'AINE',aliases:['aine','advil']},
  {id:'naproxen',name:'Naproxeno',group:'AINE',aliases:['aine','flanax']},
  {id:'diclofenac',name:'Diclofenaco',group:'AINE',aliases:['aine','voltaren']},
  {id:'enalapril',name:'Enalapril',group:'IECA',aliases:['ieca','renitec']},
  {id:'ramipril',name:'Ramipril',group:'IECA',aliases:['ieca','triatec']},
  {id:'captopril',name:'Captopril',group:'IECA',aliases:['ieca','capoten']},
  {id:'losartan',name:'Losartana',group:'BRA',aliases:['bra','losartan','aradois']},
  {id:'hydrochlorothiazide',name:'Hidroclorotiazida',group:'Tiazídico',aliases:['hctz','tiazidico','tiazídico']},
  {id:'chlorthalidone',name:'Clortalidona',group:'Tiazídico',aliases:['tiazidico','higroton']},
  {id:'furosemide',name:'Furosemida',group:'Diurético de alça',aliases:['lasix']},
  {id:'warfarin',name:'Varfarina',group:'Anticoagulante',aliases:['marevan','coumadin']},
  {id:'apixaban',name:'Apixabana',group:'DOAC',aliases:['eliquis','doac']},
  {id:'rivaroxaban',name:'Rivaroxabana',group:'DOAC',aliases:['xarelto','doac']},
  {id:'aspirin',name:'AAS / ácido acetilsalicílico',group:'Antiagregante',aliases:['aas','aspirina','acido acetilsalicilico']},
  {id:'clopidogrel',name:'Clopidogrel',group:'Antiagregante',aliases:['plavix']},
  {id:'omeprazole',name:'Omeprazol',group:'IBP',aliases:['ibp','ppi']},
  {id:'pantoprazole',name:'Pantoprazol',group:'IBP',aliases:['ibp','pantozol']},
  {id:'amiodarone',name:'Amiodarona',group:'Antiarrítmico',aliases:['ancoron','atlansil']},
  {id:'metoclopramide',name:'Metoclopramida',group:'Antiemético / pró-cinético',aliases:['plasil']},
  {id:'tramadol',name:'Tramadol',group:'Opioide',aliases:['tramal']},
  {id:'codeine',name:'Codeína',group:'Opioide',aliases:[]},
  {id:'morphine',name:'Morfina',group:'Opioide',aliases:[]},
  {id:'levodopa',name:'Levodopa',group:'Antiparkinsoniano',aliases:['prolopa','sinemet']},
  {id:'oxybutynin',name:'Oxibutinina',group:'Anticolinérgico urinário',aliases:['retemic']},
  {id:'tolterodine',name:'Tolterodina',group:'Anticolinérgico urinário',aliases:['detrusitol']},
  {id:'solifenacin',name:'Solifenacina',group:'Anticolinérgico urinário',aliases:['vesicare']},
  {id:'biperiden',name:'Biperideno',group:'Anticolinérgico antiparkinsoniano',aliases:['akineton']},
  {id:'selegiline',name:'Selegilina',group:'IMAO-B',aliases:['jumexil','niar']},
  {id:'theophylline',name:'Teofilina',group:'Broncodilatador',aliases:[]},
  {id:'tamoxifen',name:'Tamoxifeno',group:'Modulador hormonal',aliases:[]},
  {id:'metoprolol',name:'Metoprolol',group:'Betabloqueador',aliases:['seloken']},
];

const QTC_IDS = ['citalopram','escitalopram','haloperidol','quetiapine','ziprasidone','chlorpromazine','levomepromazine','amitriptyline','nortriptyline','imipramine','clomipramine','trazodone','amisulpride','sulpiride','paliperidone','amiodarone','donepezil','galantamine'];
const SEROTONIN_IDS = ['fluoxetine','sertraline','escitalopram','citalopram','fluvoxamine','paroxetine','venlafaxine','desvenlafaxine','duloxetine','vortioxetine','vilazodone','trazodone','mirtazapine','amitriptyline','nortriptyline','imipramine','clomipramine','lithium','tramadol','tranylcypromine','selegiline','buspirone'];
const MAOI_IDS = ['tranylcypromine','selegiline'];
const SEDATION_IDS = ['clonazepam','diazepam','lorazepam','alprazolam','bromazepam','midazolam','flurazepam','clobazam','zolpidem','zopiclone','eszopiclone','quetiapine','clozapine','olanzapine','chlorpromazine','levomepromazine','risperidone','haloperidol','mirtazapine','trazodone','amitriptyline','nortriptyline','imipramine','clomipramine','doxepinLow','gabapentin','pregabalin','valproate','lemborexant','tramadol','codeine','morphine','hydroxyzine'];
const ORTHOSTASIS_IDS = ['quetiapine','chlorpromazine','levomepromazine','risperidone','trazodone','amitriptyline','nortriptyline','imipramine','clomipramine','olanzapine','clozapine','enalapril','ramipril','captopril','losartan','hydrochlorothiazide','chlorthalidone','furosemide','metoprolol'];
const HYPONATREMIA_IDS = ['fluoxetine','sertraline','escitalopram','citalopram','fluvoxamine','paroxetine','venlafaxine','desvenlafaxine','duloxetine','vortioxetine','vilazodone','hydrochlorothiazide','chlorthalidone','carbamazepine','oxcarbazepine','quetiapine','risperidone','olanzapine','haloperidol','aripiprazole','clozapine','chlorpromazine','levomepromazine','amisulpride','sulpiride','paliperidone','brexpiprazole','ziprasidone'];
const BLEEDING_PSYCH_IDS = ['fluoxetine','sertraline','escitalopram','citalopram','fluvoxamine','paroxetine','venlafaxine','desvenlafaxine','duloxetine','vortioxetine','vilazodone'];
const BLEEDING_CO_IDS = ['ibuprofen','naproxen','diclofenac','aspirin','clopidogrel','warfarin','apixaban','rivaroxaban'];
const SEIZURE_IDS = ['bupropion','clozapine','chlorpromazine','amitriptyline','nortriptyline','imipramine','clomipramine','tramadol','lithium'];
const NSAID_IDS = ['ibuprofen','naproxen','diclofenac'];
const ACEI_IDS = ['enalapril','ramipril','captopril'];
const ARB_IDS = ['losartan'];
const THIAZIDE_IDS = ['hydrochlorothiazide','chlorthalidone'];
const LITHIUM_RISK_IDS = [...NSAID_IDS,...ACEI_IDS,...ARB_IDS,...THIAZIDE_IDS];
const BENZO_IDS = ['clonazepam','diazepam','lorazepam','alprazolam','bromazepam','midazolam','flurazepam','clobazam'];
const Z_DRUG_IDS = ['zolpidem','zopiclone','eszopiclone'];
const OPIOID_IDS = ['tramadol','codeine','morphine'];
const GABAPENTINOID_IDS = ['gabapentin','pregabalin'];
const CYP2D6_INHIBITOR_IDS = ['fluoxetine','paroxetine','bupropion'];
const CYP2D6_SUBSTRATE_IDS = ['risperidone','aripiprazole','brexpiprazole','haloperidol','amitriptyline','nortriptyline','imipramine','clomipramine','tamoxifen','metoprolol','codeine','tramadol'];
const FLUVOXAMINE_SUBSTRATE_IDS = ['clozapine','olanzapine','duloxetine','agomelatine','melatonin','theophylline','warfarin'];
const CHEI_IDS = ['donepezil','rivastigmine','galantamine'];
const DOPAMINE_IDS = ['levodopa','pramipexole'];
const PREFERRED_PD_ANTIPSYCHOTICS = ['quetiapine','clozapine'];
const DOAC_IDS = ['apixaban','rivaroxaban'];
const PPI_OMEPRAZOLE_IDS = ['omeprazole'];
const SSRI_QTC_PPI_IDS = ['citalopram','escitalopram'];

function normalizeInteractionText(value) {
  return String(value??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
}

function interactionMedicationCatalog() {
  const catalog = typeof drugs==='undefined' ? {} : drugs;
  const fromCatalog = Object.keys(catalog).map(id=>{
    const drug=catalog[id];
    return {
      id,
      catalogId:id,
      name:drug?.name??id,
      group:drug?.group??'Catálogo PsicoGeriatria',
      aliases:[],
      source:'catalog',
    };
  });
  const extras=INTERACTION_CO_MEDICATIONS.map(item=>({
    id:item.id,
    catalogId:catalog[item.id]?item.id:'',
    name:item.name,
    group:item.group,
    aliases:item.aliases??[],
    source:'comed',
  }));
  const seen=new Set(fromCatalog.map(item=>item.id));
  return [...fromCatalog,...extras.filter(item=>!seen.has(item.id))].sort((a,b)=>a.name.localeCompare(b.name,'pt-BR'));
}

function findInteractionMedication(id) {
  return interactionMedicationCatalog().find(item=>item.id===id)??null;
}

function searchInteractionMedications(query='') {
  const needle=normalizeInteractionText(query);
  return interactionMedicationCatalog().filter(item=>{
    if(!needle) return true;
    const haystack=normalizeInteractionText([item.name,item.group,...item.aliases,item.id].join(' '));
    return haystack.includes(needle);
  });
}

function interactionDrugName(id) {
  return findInteractionMedication(id)?.name ?? (typeof drugs!=='undefined' && drugs[id]?.name) ?? id;
}

function selectedInteractionMeds(ids=[]) {
  return [...new Set(ids.filter(Boolean))].map(findInteractionMedication).filter(Boolean);
}

function idsWithFlag(ids, flagIds) {
  const set=new Set(flagIds);
  return ids.filter(id=>set.has(id));
}

function addFinding(findings, {id,severity,layer,title,detail,drugs:involved=[],monitor=''}) {
  findings.push({
    id,
    severity,
    severityLabel:INTERACTION_SEVERITY[severity].label,
    layer,
    title,
    detail,
    drugs:involved,
    drugNames:involved.map(interactionDrugName),
    monitor,
  });
}

function analyzePharmacodynamicRisks(ids, findings) {
  const qtc=idsWithFlag(ids,QTC_IDS);
  if(qtc.length>=2) {
    const high=qtc.some(id=>['citalopram','escitalopram','haloperidol','ziprasidone','amiodarone','chlorpromazine'].includes(id));
    addFinding(findings,{
      id:'pd-qtc',
      severity:high && qtc.length>=2 ? 'critical' : 'moderate',
      layer:'pd',
      title:'Prolongamento de QTc cumulativo',
      detail:`Há ${qtc.length} fármacos com potencial de prolongar o QTc: ${qtc.map(interactionDrugName).join(', ')}. A combinação aumenta o risco de torsades de pointes, sobretudo em idosos, bradicardia, hipocalemia ou hipomagnesemia.`,
      drugs:qtc,
      monitor:'Solicitar ECG, potássio e magnésio. Rever dose, bradicardizantes e outros prolongadores de QT. Suspender ou substituir se o QTc estiver prolongado ou houver síncope.',
    });
  } else if(qtc.length===1 && ids.includes('donepezil')) {
    addFinding(findings,{
      id:'pd-qtc-single',
      severity:'cumulative',
      layer:'pd',
      title:'Fármaco com atenção para QTc / bradicardia',
      detail:`${interactionDrugName(qtc[0])} pede revisão de pulso, síncope e outros fatores de risco cardíaco, especialmente com donepezila ou outros bradicardizantes.`,
      drugs:qtc,
      monitor:'Checar pulso, história de síncope e ECG conforme o risco clínico.',
    });
  }

  const serotonin=idsWithFlag(ids,SEROTONIN_IDS);
  const maoi=idsWithFlag(ids,MAOI_IDS);
  if(maoi.length && serotonin.some(id=>!MAOI_IDS.includes(id))) {
    addFinding(findings,{
      id:'pd-serotonin-maoi',
      severity:'critical',
      layer:'pd',
      title:'Síndrome serotoninérgica · IMAO com serotoninérgico',
      detail:`A combinação de ${maoi.map(interactionDrugName).join(', ')} com ${serotonin.filter(id=>!MAOI_IDS.includes(id)).map(interactionDrugName).join(', ')} pode precipitar síndrome serotoninérgica grave. Evite a sobreposição e respeite o intervalo de washout.`,
      drugs:[...new Set([...maoi,...serotonin])],
      monitor:'Sinais de alerta: clônus, agitação, diaforese, hipertermia, hiperreflexia, midríase e instabilidade autonômica. Avaliação imediata se esses sinais surgirem.',
    });
  } else if(serotonin.length>=2) {
    addFinding(findings,{
      id:'pd-serotonin',
      severity:serotonin.length>=3 || (ids.includes('tramadol') && serotonin.some(id=>BLEEDING_PSYCH_IDS.includes(id)||['trazodone','mirtazapine','lithium'].includes(id))) ? 'critical' : 'moderate',
      layer:'pd',
      title:'Risco de síndrome serotoninérgica',
      detail:`Há ${serotonin.length} agentes serotoninérgicos: ${serotonin.map(interactionDrugName).join(', ')}. A sobreposição de ISRS, IRSN, trazodona, mirtazapina, tricíclicos, lítio ou tramadol eleva o risco.`,
      drugs:serotonin,
      monitor:'Vigiar clônus, agitação, diaforese, hipertermia, tremor e hiperreflexia. Suspender o agente mais recente se houver suspeita clínica.',
    });
  }

  const acb=typeof scoreACB==='function' ? scoreACB(ids) : {total:0,alert:false,items:[],label:''};
  if(acb.total>=3) {
    addFinding(findings,{
      id:'pd-acb',
      severity:acb.total>=5 ? 'critical' : 'moderate',
      layer:'pd',
      title:`Carga anticolinérgica cumulativa · ACB ${acb.total}`,
      detail:`O escore ACB combinado é ${acb.total}. ${acb.label} Fármacos pontuados: ${acb.items.filter(item=>item.score>0).map(item=>`${item.name} (${item.score})`).join(', ') || 'nenhum'}.`,
      drugs:acb.items.filter(item=>item.score>0).map(item=>item.id),
      monitor:'Revisar cognição, delirium, quedas, constipação, boca seca e retenção urinária. Considerar substituição por alternativas com ACB 0 e o guia de desprescrição de anticolinérgicos.',
    });
  } else if(acb.total>=1) {
    addFinding(findings,{
      id:'pd-acb-low',
      severity:'cumulative',
      layer:'pd',
      title:`Carga anticolinérgica · ACB ${acb.total}`,
      detail:`O escore ACB combinado é ${acb.total}. ${acb.label}`,
      drugs:acb.items.filter(item=>item.score>0).map(item=>item.id),
      monitor:'Evitar somar novos anticolinérgicos e reavaliar sintomas como constipação, boca seca e atenção.',
    });
  }

  const sedation=idsWithFlag(ids,SEDATION_IDS);
  if(sedation.length>=2) {
    addFinding(findings,{
      id:'pd-sedation',
      severity:sedation.length>=3 ? 'moderate' : 'cumulative',
      layer:'pd',
      title:'Sedação, quedas e comprometimento psicomotor',
      detail:`Há ${sedation.length} fármacos sedativos ou depressores do SNC: ${sedation.map(interactionDrugName).join(', ')}. Benzodiazepínicos, drogas-Z, antipsicóticos, tricíclicos, mirtazapina, trazodona, gabapentinoides e opioides somam risco de queda e confusão.`,
      drugs:sedation,
      monitor:'Rever marcha, vigilância diurna, álcool, apneia e necessidade de cada sedativo. Orientar levantar-se com apoio.',
    });
  }

  const ortho=idsWithFlag(ids,ORTHOSTASIS_IDS);
  if(ortho.length>=2) {
    addFinding(findings,{
      id:'pd-orthostasis',
      severity:ortho.length>=3 ? 'moderate' : 'cumulative',
      layer:'pd',
      title:'Hipotensão ortostática, síncope e quedas',
      detail:`Há ${ortho.length} fármacos associados a ortostase: ${ortho.map(interactionDrugName).join(', ')}. Quetiapina, clorpromazina, risperidona, trazodona, tricíclicos e anti-hipertensivos podem somar risco de síncope.`,
      drugs:ortho,
      monitor:'Medir PA deitado/sentado e em pé. Revisar hidratação, dose anti-hipertensiva e horário dos psicotrópicos.',
    });
  }

  const sodium=idsWithFlag(ids,HYPONATREMIA_IDS);
  if(sodium.length>=2) {
    addFinding(findings,{
      id:'pd-hyponatremia',
      severity:sodium.some(id=>THIAZIDE_IDS.includes(id)) && sodium.some(id=>BLEEDING_PSYCH_IDS.includes(id)||['carbamazepine','oxcarbazepine'].includes(id)) ? 'moderate' : 'cumulative',
      layer:'pd',
      title:'Hiponatremia / SIADH',
      detail:`A combinação inclui fármacos associados a hiponatremia: ${sodium.map(interactionDrugName).join(', ')}. ISRS/IRSN, tiazídicos, carbamazepina/oxcarbazepina e antipsicóticos pedem vigilância em idosos.`,
      drugs:sodium,
      monitor:'Dosar Na+ sérico em 1–2 semanas após início ou associação em idosos, e antes se houver confusão, queda ou convulsão.',
    });
  }

  const bleedPsych=idsWithFlag(ids,BLEEDING_PSYCH_IDS);
  const bleedCo=idsWithFlag(ids,BLEEDING_CO_IDS);
  if(bleedPsych.length && bleedCo.length) {
    const triple=bleedCo.length>=2 || (bleedCo.includes('warfarin')||bleedCo.some(id=>DOAC_IDS.includes(id))) && bleedCo.some(id=>NSAID_IDS.includes(id)||id==='aspirin');
    addFinding(findings,{
      id:'pd-bleeding',
      severity:triple ? 'critical' : 'moderate',
      layer:'pd',
      title:'Risco de sangramento digestivo',
      detail:`${bleedPsych.map(interactionDrugName).join(', ')} com ${bleedCo.map(interactionDrugName).join(', ')} aumenta o risco de sangramento, sobretudo gastrointestinal. ISRS/IRSN reduzem a recaptação plaquetária de serotonina.`,
      drugs:[...bleedPsych,...bleedCo],
      monitor:'Reavaliar necessidade do AINE ou do antiagregante. Considerar gastroproteção com IBP quando o risco digestivo for alto, preferindo pantoprazol se houver citalopram ou escitalopram.',
    });
  }

  const seizure=idsWithFlag(ids,SEIZURE_IDS);
  if(seizure.length>=2) {
    addFinding(findings,{
      id:'pd-seizure',
      severity:'moderate',
      layer:'pd',
      title:'Redução do limiar convulsivo',
      detail:`Há ${seizure.length} fármacos que podem reduzir o limiar convulsivo: ${seizure.map(interactionDrugName).join(', ')}. Bupropiona, clozapina, clorpromazina, tricíclicos, tramadol e lítio pedem cautela combinados.`,
      drugs:seizure,
      monitor:'Rever história de epilepsia, abstinência, distúrbio hidroeletrolítico e dose. Evitar a combinação se o risco convulsivo já for alto.',
    });
  } else if(seizure.length===1 && ids.length>=2) {
    addFinding(findings,{
      id:'pd-seizure-single',
      severity:'cumulative',
      layer:'pd',
      title:'Fármaco que reduz o limiar convulsivo',
      detail:`${interactionDrugName(seizure[0])} pode reduzir o limiar convulsivo. Some o risco se houver outros agentes, privação de sono ou distúrbio metabólico.`,
      drugs:seizure,
      monitor:'Confirmar indicação, dose e fatores precipitantes de convulsão.',
    });
  }

  return acb;
}

function pairPresent(ids, left, right) {
  const a=Array.isArray(left)?left:[left];
  const b=Array.isArray(right)?right:[right];
  const hitA=ids.filter(id=>a.includes(id));
  const hitB=ids.filter(id=>b.includes(id));
  if(!hitA.length || !hitB.length) return null;
  if(hitA.length===1 && hitB.length===1 && hitA[0]===hitB[0]) return null;
  return {left:hitA,right:hitB,drugs:[...new Set([...hitA,...hitB])]};
}

function analyzePharmacokineticPairs(ids, findings) {
  const lithium=pairPresent(ids,'lithium',LITHIUM_RISK_IDS);
  if(lithium) {
    addFinding(findings,{
      id:'pk-lithium',
      severity:'critical',
      layer:'pk',
      title:'Lítio + AINE / IECA / BRA / tiazídico',
      detail:`${lithium.right.map(interactionDrugName).join(', ')} pode reduzir a depuração do lítio e elevar a litemia, com risco de intoxicação. Evite a associação sempre que possível.`,
      drugs:lithium.drugs,
      monitor:'Dosar litemia e função renal após qualquer início, troca ou ajuste desses fármacos. Orientar hidratação e sinais de toxicidade: tremor grosseiro, vômitos, ataxia, confusão.',
    });
  }

  if(ids.includes('valproate') && ids.includes('lamotrigine')) {
    addFinding(findings,{
      id:'pk-valproate-lamotrigine',
      severity:'critical',
      layer:'pk',
      title:'Valproato + lamotrigina',
      detail:'O valproato inibe a glicuronidação da lamotrigina e pode dobrar seus níveis, aumentando o risco de rash grave, Stevens-Johnson e necrólise epidérmica tóxica.',
      drugs:['valproate','lamotrigine'],
      monitor:'Reduzir a dose inicial e a titulação da lamotrigina pela metade. Orientar interrupção imediata se surgir rash, febre ou mucosite.',
    });
  }

  const fluvox=pairPresent(ids,'fluvoxamine',FLUVOXAMINE_SUBSTRATE_IDS);
  if(fluvox) {
    addFinding(findings,{
      id:'pk-fluvoxamine',
      severity:'critical',
      layer:'pk',
      title:'Fluvoxamina (CYP1A2 / CYP2C19) + substrato sensível',
      detail:`A fluvoxamina inibe CYP1A2 e CYP2C19 e pode elevar de forma importante a exposição a ${fluvox.right.map(interactionDrugName).join(', ')}. Evite a combinação ou reduza drasticamente a dose do substrato, com monitorização especializada.`,
      drugs:fluvox.drugs,
      monitor:'Preferir outro ISRS quando possível. Se a associação for inevitável, reduzir o substrato, vigiar toxicidade e níveis quando disponíveis (clozapina, teofilina, INR).',
    });
  }

  const cyp2d6=pairPresent(ids,CYP2D6_INHIBITOR_IDS,CYP2D6_SUBSTRATE_IDS);
  if(cyp2d6) {
    const codeineIssue=cyp2d6.right.includes('codeine');
    addFinding(findings,{
      id:'pk-cyp2d6',
      severity:cyp2d6.right.some(id=>['risperidone','amitriptyline','clomipramine','tamoxifen'].includes(id)) ? 'critical' : 'moderate',
      layer:'pk',
      title:'Inibidor potente de CYP2D6 + substrato',
      detail:`${cyp2d6.left.map(interactionDrugName).join(', ')} inibe CYP2D6 e pode elevar a exposição a ${cyp2d6.right.map(interactionDrugName).join(', ')}. ${codeineIssue?'A codeína depende de CYP2D6 para formar morfina; a inibição reduz analgesia e não elimina o risco de outros opioides.':''}`.trim(),
      drugs:cyp2d6.drugs,
      monitor:'Rever dose do substrato, efeitos extrapiramidais, níveis de tricíclicos, eficácia do tamoxifeno e bradicardia com metoprolol. Fluoxetina mantém inibição por semanas após a retirada.',
    });
  }

  if(ids.includes('carbamazepine')) {
    const victims=ids.filter(id=>id!=='carbamazepine' && (
      (typeof drugs!=='undefined' && drugs[id]) || DOAC_IDS.includes(id) || id==='warfarin'
    ));
    if(victims.length) {
      addFinding(findings,{
        id:'pk-carbamazepine',
        severity:victims.some(id=>['quetiapine','lurasidone','clozapine','lamotrigine',...DOAC_IDS].includes(id)) ? 'critical' : 'moderate',
        layer:'pk',
        title:'Carbamazepina · indução de CYP3A4 / UGT',
        detail:`A carbamazepina é indutora potente de CYP3A4/UGT e pode reduzir de forma expressiva a eficácia de ${victims.map(interactionDrugName).join(', ')}. Quetiapina, risperidona, lamotrigina e DOACs estão entre os pares de maior impacto.`,
        drugs:['carbamazepine',...victims],
        monitor:'Reavaliar resposta clínica após iniciar ou retirar a carbamazepina. A indução leva 1–2 semanas para se instalar e desaparecer. Evitar clozapina + carbamazepina pelo risco hematológico.',
      });
    }
  }

  const ppi=pairPresent(ids,SSRI_QTC_PPI_IDS,PPI_OMEPRAZOLE_IDS);
  if(ppi) {
    addFinding(findings,{
      id:'pk-citalopram-omeprazole',
      severity:'moderate',
      layer:'pk',
      title:'Citalopram / escitalopram + omeprazol',
      detail:'O omeprazol inibe CYP2C19 e pode aumentar o nível de citalopram ou escitalopram, elevando o risco de prolongamento do QTc.',
      drugs:ppi.drugs,
      monitor:'Se um IBP for necessário, preferir pantoprazol. Rever dose máxima do ISRS, ECG e eletrólitos.',
    });
  }

  const bzdLike=[...idsWithFlag(ids,BENZO_IDS),...idsWithFlag(ids,Z_DRUG_IDS)];
  const opioids=idsWithFlag(ids,OPIOID_IDS);
  const gaba=idsWithFlag(ids,GABAPENTINOID_IDS);
  if(bzdLike.length && opioids.length) {
    addFinding(findings,{
      id:'pk-bzd-opioid',
      severity:'critical',
      layer:'pk',
      title:'Benzodiazepínico / droga-Z + opioide ou tramadol',
      detail:`${bzdLike.map(interactionDrugName).join(', ')} com ${opioids.map(interactionDrugName).join(', ')} aumenta depressão respiratória, sedação grave e quedas. Há alerta de caixa da FDA e critério de Beers para essa combinação.`,
      drugs:[...bzdLike,...opioids],
      monitor:'Evitar a associação. Se inevitável, usar a menor dose, o menor tempo, e vigiar sedação, frequência respiratória e quedas.',
    });
  } else if(bzdLike.length && gaba.length) {
    addFinding(findings,{
      id:'pk-bzd-gabapentinoid',
      severity:'critical',
      layer:'pk',
      title:'Benzodiazepínico / droga-Z + gabapentinoide',
      detail:`${bzdLike.map(interactionDrugName).join(', ')} com ${gaba.map(interactionDrugName).join(', ')} soma sedação, risco respiratório e quedas, especialmente em idosos frágeis.`,
      drugs:[...bzdLike,...gaba],
      monitor:'Reavaliar a necessidade de ambos. Monitorar sedação, marcha e respiração, sobretudo no início ou após aumento de dose.',
    });
  }

  const antipsychotics=ids.filter(id=>typeof isAntipsychotic==='function'?isAntipsychotic(id):['quetiapine','clozapine','olanzapine','risperidone','haloperidol','aripiprazole','brexpiprazole','ziprasidone','paliperidone','chlorpromazine','levomepromazine','amisulpride','sulpiride'].includes(id));
  const dopamine=idsWithFlag(ids,DOPAMINE_IDS);
  if(antipsychotics.length && dopamine.length) {
    const onlyPreferred=antipsychotics.every(id=>PREFERRED_PD_ANTIPSYCHOTICS.includes(id));
    addFinding(findings,{
      id:'pk-antipsychotic-levodopa',
      severity:onlyPreferred ? 'moderate' : 'critical',
      layer:'pk',
      title:'Antipsicótico + levodopa / agonista dopaminérgico',
      detail:`${antipsychotics.map(interactionDrugName).join(', ')} antagoniza receptores D2 e pode piorar de forma importante o parkinsonismo tratado com ${dopamine.map(interactionDrugName).join(', ')}. ${onlyPreferred?'Quetiapina e clozapina são as opções menos prejudiciais quando o antipsicótico for inevitável.':'Prefira quetiapina ou clozapina se o antipsicótico for inevitável; evite bloqueadores D2 potentes.'}`,
      drugs:[...antipsychotics,...dopamine],
      monitor:'Acompanhar marcha, rigidez, tremor, discinesia e psicose. Em Lewy ou Parkinson, revisão especializada é obrigatória.',
    });
  }

  const acbHigh=ids.filter(id=>{
    if(typeof findAcbMedication==='function') {
      const item=findAcbMedication(id);
      return item && item.score>=2;
    }
    return ['amitriptyline','paroxetine','olanzapine','quetiapine','clozapine','oxybutynin','biperiden','chlorpromazine'].includes(id);
  });
  const chei=idsWithFlag(ids,CHEI_IDS);
  if(acbHigh.length && chei.length) {
    addFinding(findings,{
      id:'pk-anticholinergic-chei',
      severity:'moderate',
      layer:'pk',
      title:'Anticolinérgico (ACB 2–3) + inibidor da colinesterase',
      detail:`${acbHigh.map(interactionDrugName).join(', ')} antagoniza diretamente ${chei.map(interactionDrugName).join(', ')} e pode anular o benefício cognitivo do anticolinesterásico.`,
      drugs:[...acbHigh,...chei],
      monitor:'Substituir o anticolinérgico por alternativa com ACB 0. Reavaliar cognição, atenção e função após a troca.',
    });
  }

  if(ids.includes('clozapine') && ids.includes('carbamazepine')) {
    addFinding(findings,{
      id:'pk-clozapine-carbamazepine',
      severity:'critical',
      layer:'pk',
      title:'Clozapina + carbamazepina',
      detail:'A combinação acumula risco de supressão medular e interação enzimática. Evite o uso concomitante.',
      drugs:['clozapine','carbamazepine'],
      monitor:'Se a troca for necessária, planejar com a equipe e intensificar hemograma/neutrófilos.',
    });
  }
}

function analyzeInteractions(selectedIds=[]) {
  const meds=selectedInteractionMeds(selectedIds);
  const ids=meds.map(item=>item.id);
  const findings=[];
  const acb=ids.length ? analyzePharmacodynamicRisks(ids, findings) : (typeof scoreACB==='function'?scoreACB([]):{total:0,alert:false,items:[],label:'Sem carga anticolinérgica relevante identificada.'});
  if(ids.length>=2) analyzePharmacokineticPairs(ids, findings);
  findings.sort((a,b)=>INTERACTION_SEVERITY[a.severity].rank-INTERACTION_SEVERITY[b.severity].rank || a.title.localeCompare(b.title,'pt-BR'));
  const grouped={
    critical:findings.filter(item=>item.severity==='critical'),
    moderate:findings.filter(item=>item.severity==='moderate'),
    cumulative:findings.filter(item=>item.severity==='cumulative'),
  };
  return {
    ids,
    meds,
    findings,
    grouped,
    acb,
    ready:ids.length>=2,
    counts:{
      selected:ids.length,
      critical:grouped.critical.length,
      moderate:grouped.moderate.length,
      cumulative:grouped.cumulative.length,
    },
  };
}

function interactionSummary(selectedIds=[]) {
  const result=analyzeInteractions(selectedIds);
  const lines=['PsicoGeriatria — Verificador de interações medicamentosas',''];
  if(!result.meds.length) {
    lines.push('Nenhum medicamento selecionado.');
  } else {
    lines.push('Medicamentos:');
    result.meds.forEach(item=>lines.push(`- ${item.name} (${item.group})`));
  }
  lines.push('',`Escore ACB combinado: ${result.acb.total}${result.acb.alert?' · alerta ≥ 3':''}`);
  if(!result.ready) {
    lines.push('','Selecione pelo menos 2 fármacos para analisar interações.');
  } else if(!result.findings.length) {
    lines.push('','Nenhuma interação cadastrada foi disparada para este conjunto. Isso não exclui outras interações da bula ou do contexto clínico.');
  } else {
    for(const severity of ['critical','moderate','cumulative']) {
      const items=result.grouped[severity];
      if(!items.length) continue;
      lines.push('',`${INTERACTION_SEVERITY[severity].label}:`);
      items.forEach(item=>{
        lines.push(`- ${item.title}`);
        lines.push(`  ${item.detail}`);
        if(item.monitor) lines.push(`  Conduta: ${item.monitor}`);
      });
    }
  }
  lines.push('',INTERACTION_DISCLAIMER);
  return lines.join('\n').trim()+'\n';
}
