Object.assign(sources, {
  ccsBpsd:['CCSMH · Diretriz canadense de BPSD e tabela por síndrome','https://www.baycrest.org/Baycrest_Centre/media/content/Hatch-et-al_CCSMH-Guidelines_2025.pdf'],
  admet:['ADMET 2 · Metilfenidato para apatia no Alzheimer','https://pubmed.ncbi.nlm.nih.gov/34570180/'],
  dlb:['DLB Consortium · Demência com corpos de Lewy','https://pmc.ncbi.nlm.nih.gov/articles/PMC5496518/'],
  remGuide:['AASM · TCSREM isolado, secundário e induzido por fármacos','https://pubmed.ncbi.nlm.nih.gov/36515157/'],
  rls:['AASM · Síndrome das pernas inquietas, diretriz 2025','https://doi.org/10.5664/jcsm.11390'],
  circadian:['AASM · Transtornos do ritmo circadiano','https://pmc.ncbi.nlm.nih.gov/articles/PMC4582061/'],
  pap:['AASM · PAP em apneia obstrutiva do sono','https://pubmed.ncbi.nlm.nih.gov/30736887/'],
  alzSleep:['Herring et al. · Suvorexanto em Alzheimer e insônia','https://pubmed.ncbi.nlm.nih.gov/31944580/'],
  zoloft:['Bula profissional brasileira · Sertralina','https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/zoloft_bula_profissional.pdf'],
  niceDep:['NICE NG222 · Tratamento da depressão','https://www.nice.org.uk/guidance/ng222/chapter/recommendations'],
  stopPd:['STOP-PD · Sertralina + olanzapina na depressão psicótica, inclusive em idosos','https://pmc.ncbi.nlm.nih.gov/articles/PMC2840400/'],
  stopPd2:['STOP-PD II · Continuação da olanzapina após remissão','https://pubmed.ncbi.nlm.nih.gov/31429896/'],
  mir:['MIR · Mirtazapina adicionada a ISRS ou IRSN','https://www.bmj.com/content/363/bmj.k4218'],
});
risks.sodium='Hiponatremia prévia';
const bpsdClusters = {
  agitation:'Agitação ou agressividade', psychosis:'Alucinações ou delírios',
  disinhibition:'Desinibição ou impulsividade', repetitive:'Compulsões ou comportamentos repetitivos',
  apathy:'Apatia ou falta de iniciativa', mood:'Tristeza ou depressão persistente',
  fear:'Ansiedade ou medo persistente', nighttime:'Inquietação noturna ou perambulação',
};
conditions.bpsd[2]=Object.entries(bpsdClusters);
const sleepPatterns = {
  insomniaOnset:'Insônia · dificuldade para iniciar',
  insomniaMaintenance:'Insônia · despertares ou despertar precoce',
  insomniaMixed:'Insônia · início e manutenção',
  insomniaComorbid:'Insônia · associada a depressão, dor ou ansiedade',
  rem:'Suspeita de TCSREM · encenação de sonhos',
  remIsolated:'TCSREM confirmado · isolado',
  remSynuclein:'TCSREM confirmado · Parkinson, Lewy ou outra sinucleinopatia',
  remMci:'TCSREM confirmado · com comprometimento cognitivo leve',
  remMedication:'TCSREM provável ou confirmado · relação com medicamento',
  circadian:'Ritmo irregular ou inversão sono–vigília',
  advanced:'Fase do sono avançada',
  delayed:'Fase do sono atrasada',
  rls:'Síndrome das pernas inquietas',
  apnea:'Suspeita ou diagnóstico de apneia obstrutiva do sono',
};
conditions.sleep[2]=Object.entries(sleepPatterns);
Object.assign(risks,{
  angle:'Glaucoma de ângulo estreito não tratado', retention:'Retenção urinária importante',
  cardiac:'IAM recente, arritmia grave ou cardiopatia instável', brady:'Bradicardia sintomática ou bloqueio relevante',
  respiratory:'Apneia importante não tratada ou insuficiência respiratória', opioids:'Opioides ou outros depressores do SNC',
  liverMild:'Insuficiência hepática leve (Child-Pugh A)', narcolepsy:'Narcolepsia', parasomnia:'Comportamento complexo prévio com droga Z',
  sodiumActive:'Hiponatremia ativa ou SIADH atribuída a fármaco', pressure:'Hipertensão não controlada',
  aneurysm:'Doença aneurismática, MAV ou hemorragia intracerebral prévia',
  mania:'Mania/hipomania atual ou sintomas mistos', eating:'Anorexia ou bulimia atual ou prévia',
  marrow:'Neutropenia importante ou depressão medular', maoi:'IMAO ou linezolida em uso / intervalo pendente',
});
Object.assign(safety,{
  reviewed:'Gatilhos avaliados e medidas não farmacológicas já tentadas',
  severe:'Risco de dano ou sofrimento grave por agitação/psicose (sintoma principal)',
  persistent:'Sintoma persistente com prejuízo relevante',
  refractory:'Tratamento específico insuficiente ou mal tolerado',
  depressionConfirmed:'Depressão moderada a grave confirmada ou indicação independente de antidepressivo',
});

categories.stimulant='Psicoestimulante';
categories.cholinergic='Inibidor da acetilcolinesterase';
categories.dopaminergic='Agonista dopaminérgico';
categories.iron='Reposição de ferro';

Object.assign(drugs, {
  methylphenidate:{name:'Metilfenidato',category:'stimulant',group:categories.stimulant,profile:[3,0,0,0,0,1,0,0],uses:'Uso off-label a considerar em apatia clinicamente relevante na doença de Alzheimer, após excluir depressão e sedação. O ADMET 2 avaliou população selecionada. Na demência frontotemporal, o suporte para apatia vem de consenso de especialistas.',extra:'Pode melhorar iniciativa em apatia. Registre um alvo funcional e confira repercussão no cotidiano.',adverse:'Insônia, perda de apetite ou peso, aumento de PA e pulso e possível piora de agitação ou psicose.',monitor:'PA, pulso, peso, ingestão, sono, agitação e benefício no alvo. Rever antecedentes cardíacos e medicações.',sources:['admet','ccsBpsd','ftd','bula']},
  rivastigmine:{name:'Rivastigmina',category:'cholinergic',group:categories.cholinergic,profile:[0,0,0,0,0,0,0,0],uses:'Tratamento cognitivo na demência de Alzheimer, na demência com corpos de Lewy e na demência da doença de Parkinson conforme etiologia, estágio, indicação e apresentação. Pode ajudar em sintomas neuropsiquiátricos da demência por corpos de Lewy. A AASM sugere especificamente a via transdérmica em cenários selecionados de TCSREM.',adverse:'Náusea, diarreia, perda ponderal, bradicardia e síncope. Adesivo pode causar reação cutânea.',monitor:'Pulso, pressão, peso e ingestão. Na apresentação transdérmica, conferir retirada do adesivo anterior e técnica de aplicação.',sources:['nice','pd','pcdtAlz','dlb','remGuide','bula'],sus:['SUS · CEAF','Consultar apresentações, critérios e indicações da RENAME e do PCDT aplicável.'],restricted:true},
  donepezil:{name:'Donepezila',category:'cholinergic',group:categories.cholinergic,profile:[0,0,0,0,0,1,0,0],uses:'Tratamento cognitivo na demência de Alzheimer e opção recomendada na demência com corpos de Lewy. Na demência da doença de Parkinson, pode ser uma alternativa especializada da classe conforme indicação e bula local.',adverse:'Náusea, diarreia, perda de peso, bradicardia, síncope e sonhos vívidos. Rever risco de QT.',monitor:'Pulso, síncope, peso, ingestão, sono e benefício no alvo. ECG conforme risco cardíaco.',sources:['nice','pd','pcdtAlz','dlb','bula'],sus:['SUS · CEAF','Consultar apresentações, critérios e indicações da RENAME e do PCDT aplicável.'],restricted:true},
  galantamine:{name:'Galantamina',category:'cholinergic',group:categories.cholinergic,profile:[0,0,0,0,0,1,0,0],uses:'Tratamento sintomático da demência de Alzheimer leve a moderada. Na demência com corpos de Lewy, é alternativa quando donepezila e rivastigmina não são toleradas; na demência da doença de Parkinson, requer discussão especializada e confirmação da indicação local.',extra:'A formulação brasileira de liberação prolongada permite administração uma vez ao dia.',adverse:'Náusea, vômitos, diarreia, redução do apetite, perda de peso, bradicardia e síncope. Há relatos pós-comercialização de prolongamento do QT e torsade de pointes.',monitor:'Pulso, síncope, peso, ingestão, hidratação e tolerância gastrointestinal. Rever função renal e hepática, interações por CYP2D6/3A4 e ECG conforme o risco.',sources:['nice','pd','pcdtAlz','doseGalantamine','galantamineLmr','beers'],sus:['SUS · CEAF','Consultar apresentações, critérios e indicações da RENAME e do PCDT aplicável.'],restricted:true},
  pramipexole:{name:'Pramipexol',category:'dopaminergic',group:categories.dopaminergic,profile:[0,2,0,0,2,0,0,0],uses:'Agonista dopaminérgico. Opção condicional para TCSREM isolado em casos selecionados, especialmente se houver muitos movimentos periódicos na polissonografia. A AASM sugere evitar uso padrão para pernas inquietas pelo risco de augmentação.',adverse:'Sonolência súbita, ortostase, alucinações e transtornos do controle de impulsos.',monitor:'Função renal, pressão em pé, sonolência, psicose e controle de impulsos. Na síndrome de pernas inquietas, vigiar antecipação e expansão dos sintomas.',sources:['remGuide','rls','bula']},
  doxepinLow:{name:'Doxepina em doses baixas',category:'sleep',group:'Tricíclico · efeito anti-H1 em doses baixas',profile:[0,2,0,0,0,0,0,0],uses:'Doses de 3 a 6 mg têm evidência para insônia de manutenção. Essas doses são inferiores às usadas como antidepressivo.',adverse:'Sonolência residual e interação com sedativos. Em doses acima de 6 mg, a carga anticolinérgica se torna especialmente relevante em idosos.',monitor:'Vigília diurna, marcha, micção, outros sedativos e risco respiratório. Evitar no glaucoma de ângulo estreito não tratado e em retenção urinária grave.',sources:['insomnia','brSleep','beers','doxlabel']},
  ferrous:{name:'Sulfato ferroso',category:'iron',group:categories.iron,profile:[0,0,0,0,0,0,0,0],uses:'Reposição oral a discutir na síndrome de pernas inquietas quando os índices de ferro indicam benefício. A via e formulação dependem da ferritina, saturação, tolerabilidade e contexto.',adverse:'Constipação, náusea e desconforto abdominal. Interage com a absorção de alguns medicamentos.',monitor:'Ferritina, saturação de transferrina, hemograma quando indicado e tolerabilidade. Investigar a causa de deficiência.',sources:['rls'],sus:['SUS · Básico','Consultar apresentações e dispensação da RENAME e da rede local.']},
});
sources.doxlabel=['DailyMed · Doxepina 3 e 6 mg','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1bec1223-5239-4eb6-a9e8-62444106d2c0'];

// Eixos editoriais de efeito típico. Zero indica efeito pouco característico no eixo.
const supplementaryProfiles = {
  lithium:[0,1,1,0,0,1,0,1], lamotrigine:[0,1,0,0,0,0,0,0], valproate:[0,2,2,0,0,0,0,1],
  clozapine:[0,3,3,0,3,1,3,0], melatonin:[0,1,0,0,0,0,0,0],
  vortioxetine:[0,0,0,0,0,0,0,0], agomelatine:[0,1,0,0,0,0,0,0], vilazodone:[1,0,0,0,0,0,0,0],
  tranylcypromine:[2,0,0,0,3,0,0,0], buspirone:[0,1,0,0,0,0,0,0],
  pregabalin:[0,2,1,3,0,0,0,0], gabapentin:[0,2,1,3,0,0,0,0],
  paliperidone:[0,2,1,0,2,2,0,3], carbamazepine:[0,2,0,1,0,0,1,0], oxcarbazepine:[0,2,0,0,0,0,0,0],
  clonazepam:[0,3,0,0,0,0,0,0], diazepam:[0,3,0,0,0,0,0,0], lorazepam:[0,3,0,0,0,0,0,0],
  alprazolam:[0,2,0,0,0,0,0,0], bromazepam:[0,2,0,0,0,0,0,0], zolpidem:[0,3,0,0,0,0,0,0],
  zopiclone:[0,3,0,0,0,0,0,0], eszopiclone:[0,3,0,0,0,0,0,0], midazolam:[0,3,0,0,0,0,0,0],
  flurazepam:[0,3,0,0,0,0,0,0], clobazam:[0,2,0,0,0,0,0,0], chlorpromazine:[0,3,2,0,3,2,3,2],
  levomepromazine:[0,3,1,0,3,2,3,1], sulpiride:[0,1,0,0,1,2,0,2], amisulpride:[0,1,0,0,1,2,0,2],
  ketamine:[0,3,0,0,0,0,0,0], esketamine:[0,2,0,0,0,0,0,0],
};
for(const [id,profile] of Object.entries(supplementaryProfiles)) drugs[id].profile=profile;
levels[0]='Pouco característico';
