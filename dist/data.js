const sources = {
  dep: ['CCSMH · Depressão em idosos', 'https://ccsmh.ca/wp-content/uploads/2021/06/CCSMH_Depression_Guidelines_FINAL_EN.pdf'],
  canmat: ['CANMAT · Depressão maior', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11351064/'],
  anxiety: ['CCSMH · Ansiedade em idosos', 'https://ccsmh.ca/areas-of-focus/anxiety/clinical-guidelines/'],
  nice: ['NICE NG97 · Demência', 'https://www.nice.org.uk/guidance/ng97/chapter/Recommendations'],
  pcdtAlz: ['Ministério da Saúde · PCDT da doença de Alzheimer, 2025', 'https://www.gov.br/saude/pt-br/assuntos/pcdt/d/doenca-de-alzheimer/view'],
  mciReview: ['Neurology · Comprometimento cognitivo leve na era dos biomarcadores', 'https://www.neurology.org/doi/full/10.1212/WNL.0000000000214953'],
  bpsd: ['CCSMH · Sintomas na demência', 'https://ccsmh.ca/areas-of-focus/dementia/clinical-guidelines/'],
  ftd: ['ERN-RND · Sintomas na demência frontotemporal', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11555005/'],
  pd: ['NICE NG71 · Parkinson', 'https://www.nice.org.uk/guidance/ng71/chapter/Recommendations'],
  bipolar: ['CANMAT/ISBD · Transtorno bipolar', 'https://doi.org/10.1176/appi.focus.20230009'],
  beers: ['AGS · Critérios de Beers 2023', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/'],
  pain: ['NICE CG173 · Dor neuropática', 'https://www.nice.org.uk/guidance/cg173/chapter/Recommendations'],
  insomnia: ['VA/DoD · Insônia crônica', 'https://www.healthquality.va.gov/guidelines/cd/insomnia/'],
  sleep: ['Cochrane · Sono na demência', 'https://www.cochrane.org/pt/evidence/CD009178_medicines-sleep-problems-dementia'],
  rem: ['AASM · Comportamento do sono REM', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10071384/'],
  mirt: ['DailyMed · Mirtazapina', 'https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=a4c012f0-50b6-42fb-9f06-a14632f23f2e'],
  rename: ['Ministério da Saúde · RENAME 2024', 'https://www.gov.br/saude/pt-br/composicao/sectics/rename'],
  remume: ['Prefeitura de São Paulo · REMUME 2026', 'https://smartsampa.prefeitura.sp.gov.br/documents/d/saude/remume_2026_ajuste-piridoxina-v2-1-pdf'],
  pcdtBipolarSus: ['Ministério da Saúde · PCDT do transtorno afetivo bipolar I', 'https://www.gov.br/saude/pt-br/assuntos/pcdt/t/transtorno-afetivo-bipolar-do-tipo-i/view'],
  pcdtTabagismo: ['Ministério da Saúde · PCDT do tabagismo', 'https://www.gov.br/saude/pt-br/assuntos/pcdt/t/tabagismo/'],
  cmed: ['Anvisa · Preços máximos CMED', 'https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/cmed/precos'],
};

const conditions = {
  depression: ['Depressão', 'Apresentação', [['episode','Episódio depressivo avaliado'],['unclear','Sintomas leves ou diagnóstico em avaliação'],['resistant','Depressão resistente após ≥2 tentativas adequadas'],['psychotic','Depressão com suspeita de psicose']]],
  anxiety: ['Ansiedade', 'Apresentação', [['gad','Ansiedade generalizada avaliada'],['unclear','Início recente ou diagnóstico em avaliação']]],
  sleep: ['Distúrbios do sono', 'Padrão do sono', [['insomnia','Insônia persistente'],['rem','Enactment de sonhos / suspeita de TCSREM'],['circadian','Inversão ou fragmentação do sono']]],
  bpsd: ['BPSD · Sintomas na demência', 'Sintoma principal', [['agitation','Agitação ou agressividade'],['psychosis','Alucinações ou delírios'],['disinhibition','Desinibição ou compulsões'],['apathy','Apatia']]],
  cognitive: ['Tratamento cognitivo', 'Estágio da demência', [['mild','Demência leve'],['moderate','Demência moderada'],['severe','Demência grave']]],
  bipolar: ['Transtorno bipolar', 'Fase clínica', [['depressed','Depressão bipolar tipo I'],['depressed2','Depressão bipolar tipo II'],['mania','Mania ou episódio misto'],['maintenance','Manutenção']]],
};
const cognition = {
  preserved:'Cognição preservada', mci:'Comprometimento cognitivo leve', alzheimer:'Demência de Alzheimer',
  vascular:'Demência vascular ou mista', lewy:'Demência com corpos de Lewy', parkinson:'Demência da doença de Parkinson',
  ftd:'Demência frontotemporal', unknown:'Demência de etiologia incerta',
};
const targets = {
  fatigue:'Fadiga', pain:'Dor neuropática', insomnia:'Insônia', appetite:'Baixo apetite',
  anxiety:'Ansiedade associada', hyperphagia:'Ganho de peso indesejável', daytime:'Sonolência diurna',
};
const risks = {
  falls:'Quedas / ortostase', qt:'QT prolongado', sodium:'Hiponatremia', kidney:'TFGe < 30',
  liver:'Hepatopatia importante', seizure:'Epilepsia / risco convulsivo', stroke:'AVC / AIT prévio',
  bleeding:'Anticoagulação / sangramento', poly:'Polifarmácia',
};
const safety = {
  crisis:'Risco imediato de auto ou heteroagressão',
  bipolar:'História de mania ou hipomania',
  reviewed:'Gatilhos e medidas de suporte já avaliados',
  severe:'Sofrimento grave ou risco de dano no BPSD',
};
const axes = [
  ['Ativação','Ativação'],['Sedação','Sedação'],['Apetite','Aumento de apetite'],['Analgesia','Ação na dor neuropática'],
  ['Ortostase','Hipotensão ortostática'],['QT','Prolongamento de QT'],['Anticolinérgico','Efeito anticolinérgico'],['Efeito motor','Efeitos motores/extrapiramidais'],
];
const levels = ['Sem efeito típico', 'Baixo', 'Moderado', 'Mais pronunciado'];
const drugs = {
  sertraline: {name:'Sertralina',group:'ISRS',profile:[1,0,0,0,0,1,0,0], uses:'Depressão e transtornos de ansiedade. Na demência frontotemporal, pode ser discutida para padrões repetitivos ou desinibição em contexto selecionado, com evidência limitada.', extra:'Baixa sedação típica, o que pode ser desejável na presença de sonolência diurna.', adverse:'Náusea ou diarreia, disfunção sexual, hiponatremia e maior tendência a sangramento com antitrombóticos.', monitor:'Tolerância gastrointestinal, risco de queda, sódio e interações conforme o contexto.', sus:['REMUME SP','Sertralina 50 mg para dispensação na rede de São Paulo. Consulte a unidade.'], sources:['dep','anxiety','ftd','beers']},
  escitalopram: {name:'Escitalopram',group:'ISRS',profile:[0,0,0,0,0,2,0,0], uses:'Opção em depressão e ansiedade generalizada após avaliação clínica.', extra:'Perfil em geral pouco sedativo. A resposta do sono varia entre indivíduos.', adverse:'Náusea, disfunção sexual, hiponatremia, sangramento e prolongamento do QT dependente da exposição.', monitor:'Rever QT, eletrólitos, outros fármacos que prolongam QT e risco de sangramento.',sources:['dep','anxiety','beers']},
  bupropion: {name:'Bupropiona',group:'Antidepressivo noradrenérgico e dopaminérgico',profile:[3,0,0,0,0,0,0,0], uses:'Opção em depressão unipolar, especialmente quando pouca sedação é desejável.', extra:'Pode favorecer vigília. O perfil ativador tem relevância quando baixa energia acompanha um episódio depressivo.', adverse:'Insônia, agitação, redução do apetite, aumento da PA e risco de convulsão. Inibe CYP2D6.', monitor:'Rever fatores de risco convulsivo, uso de medicamentos com interação, PA e sono. Evitar em transtorno convulsivo.',sus:['SUS · Tabagismo','RENAME e REMUME SP listam bupropiona 150 mg para controle do tabagismo. A via identificada é específica dessa finalidade.'], restricted:true,sources:['dep','canmat','beers']},
  duloxetine: {name:'Duloxetina',group:'IRSN',profile:[1,1,0,3,1,0,0,0],uses:'Opção em depressão e ansiedade generalizada que também pode tratar dor neuropática em indicações estabelecidas.',extra:'Se depressão e dor neuropática coexistem, pode tratar os dois alvos com um único fármaco.',adverse:'Náusea, sudorese, alterações de PA, hiponatremia, quedas e sintomas de retirada.',monitor:'Rever função renal e hepática, PA, sódio conforme risco e interações. Evitar com TFGe < 30 ou hepatopatia crônica importante.',sources:['dep','anxiety','pain','beers']},
  mirtazapine: {name:'Mirtazapina',group:'Antidepressivo noradrenérgico e serotoninérgico',profile:[0,3,3,0,1,1,0,0],uses:'Opção para depressão em que baixa ingestão e insônia coexistem com sintomas afetivos.',extra:'Pode aumentar apetite e peso e causar sonolência. O efeito no apetite é variável e requer avaliação das causas da baixa ingestão.',adverse:'Sonolência diurna, ganho de peso, tontura e possível ortostase.',monitor:'Acompanhar peso, ingestão, mobilidade e sedação. Rever função renal e outros sedativos.',sources:['dep','mirt','beers']},
  fluoxetine: {name:'Fluoxetina',group:'ISRS',profile:[2,0,0,0,0,1,0,0],uses:'Opção de acesso no tratamento da depressão, com ponderação especial em polifarmácia geriátrica.',extra:'Tendência a ativação, com possibilidade de agravar insônia e inquietação.',adverse:'Náusea, insônia, hiponatremia, sangramento e interações por CYP2D6. Meia-vida longa, inclusive do metabólito.',monitor:'Revisar interações, apetite, sono, sangramento e sódio conforme risco. Efeitos e interações podem persistir após retirada.',sus:['SUS · Básico','RENAME e REMUME SP. A apresentação pode variar, inclusive cápsula ou comprimido de 20 mg.'],sources:['dep','canmat','beers']},
  citalopram: {name:'Citalopram',group:'ISRS',profile:[0,1,0,0,0,3,0,0],uses:'Em casos selecionados de agitação em Alzheimer, há evidência específica com limitações de segurança e de dose. Uso off-label nesse contexto.',extra:'Uma alternativa a discutir em situações persistentes quando o perfil de segurança permitir.',adverse:'Prolongamento do QT, hiponatremia e sangramento. A dose do estudo CitAD levanta preocupação cardíaca e cognitiva em idosos.',monitor:'Rever ECG, eletrólitos, risco de sangramento e interações antes de cogitar uso. Benefício com esquemas mais baixos é incerto.',sources:['bpsd','beers']},
  risperidone: {name:'Risperidona',group:'Antipsicótico de segunda geração',profile:[0,2,1,0,2,1,0,3],uses:'Pode ser discutida por tempo limitado na agressividade ou psicose grave da demência em contextos selecionados, após avaliação de causas e alternativas.',extra:'Pode reduzir o sintoma-alvo em alguns casos graves. Documentar benefício observável e prazo de reavaliação.',adverse:'Parkinsonismo, acatisia, ortostase, sedação e hiperprolactinemia. Em demência há risco aumentado de AVC e mortalidade.',monitor:'Evitar em Lewy/Parkinson. Monitorar marcha, sedação, PA, sintomas extrapiramidais e eventos cerebrovasculares.',sus:['SUS · Protocolo / rede SP','Apresentações na RENAME pelo CEAF, conforme PCDT. A REMUME SP lista 2 mg em fluxos próprios. Confirme indicação e apresentação.'],restricted:true,sources:['nice','bpsd','beers']},
  quetiapine: {name:'Quetiapina',group:'Antipsicótico de segunda geração',profile:[0,3,2,0,3,2,1,1],uses:'Opção estabelecida no transtorno bipolar em fases selecionadas. Em psicose na demência, a evidência e a escolha dependem do subtipo e do risco.',extra:'Menor propensão a efeitos motores que a risperidona, com sedação e ortostase mais salientes.',adverse:'Sedação, hipotensão ortostática, alteração metabólica e QT. Em demência, antipsicóticos elevam risco de AVC e mortalidade.',monitor:'Rever PA em ortostase, marcha, glicemia, lipídios, peso, QT e resposta ao sintoma-alvo.',sus:['SUS · CEAF','RENAME no Componente Especializado conforme PCDT. Na REMUME SP há apresentações hospitalares.'],restricted:true,sources:['bipolar','nice','pd','beers']},
  trazodone: {name:'Trazodona',group:'Antidepressivo serotoninérgico',profile:[0,3,0,0,3,1,0,0],uses:'Em demência frontotemporal, opção off-label discutida para inquietação motora e outros sintomas comportamentais selecionados, com evidência limitada.',extra:'A sedação pode ocorrer, com potencial de prejudicar equilíbrio e vigilância diurna.',adverse:'Sonolência, tontura, ortostase, quedas e, raramente, priapismo.',monitor:'Rever PA em ortostase, quedas e interações serotoninérgicas ou sedativas.',sources:['ftd','sleep','insomnia','beers']},
  lithium: {name:'Carbonato de lítio',group:'Estabilizador do humor',profile:null,uses:'Tratamento do transtorno bipolar em fases selecionadas, dependente de monitorização clínica e laboratorial.',extra:'Pode ter valor na prevenção de recorrência, quando o perfil clínico e a capacidade de monitorização permitem.',adverse:'Tremor, poliúria, disfunção tireoidiana, alterações renais e toxicidade. Desidratação, tiazídicos, IECA/BRA e AINEs podem elevar litemia.',monitor:'Planejar litemia, função renal, TSH, cálcio, eletrólitos e revisão de interações. Em disfunção renal grave, requer avaliação especializada.',sus:['SUS · Básico','Carbonato de lítio 300 mg na RENAME e na REMUME SP.'],sources:['bipolar','beers']},
  lamotrigine: {name:'Lamotrigina',group:'Estabilizador do humor',profile:null,uses:'Opção para depressão bipolar ou manutenção em contexto selecionado, particularmente quando predomina o polo depressivo.',extra:'Baixa carga sedativa e metabólica em comparação com opções mais sedativas.',adverse:'Tontura, ataxia e erupção cutânea. Há risco raro e grave de Stevens–Johnson; valproato eleva a exposição.',monitor:'Requer titulação gradual individualizada, revisão de interações e orientação sobre rash. Sem papel na mania aguda.',sus:['SUS · CEAF','RENAME no Componente Especializado para indicações como transtorno bipolar tipo I e epilepsia, conforme PCDT.'],restricted:true,sources:['bipolar','beers']},
  valproate: {name:'Valproato / divalproato',group:'Estabilizador do humor',profile:null,uses:'Opção para mania e manutenção em cenários bipolares selecionados. Evitar seu uso para agitação na demência sem indicação independente.',extra:'Pode ser discutido em mania quando o contexto clínico e a função hepática permitem.',adverse:'Sedação, tremor, trombocitopenia, ganho de peso, hepatotoxicidade e encefalopatia hiperamonêmica.',monitor:'Rever função hepática, plaquetas, hemograma, interações e nível sérico quando indicado. Evitar em hepatopatia significativa.',sus:['SUS · conforme formulação','A RENAME lista ácido valproico/valproato de sódio no componente básico. A REMUME SP lista valproato e divalproato em redes distintas. A cotação é de divalproato LP.'],sources:['bipolar','nice','beers']},
  clozapine: {name:'Clozapina',group:'Antipsicótico de segunda geração',profile:null,uses:'Discussão especializada em psicose na doença de Parkinson quando a conduta padrão não é eficaz. Em demência com corpos de Lewy, a evidência específica é escassa.',extra:'Evidência na psicose da doença de Parkinson e menor propensão a piora motora do que bloqueadores dopaminérgicos potentes.',adverse:'Neutropenia, ortostase, sedação, constipação grave, convulsão e miocardite. Em demência persiste o alerta de mortalidade.',monitor:'Exige acompanhamento especializado e monitorização hematológica conforme protocolo, além de seguimento de constipação e sinais de toxicidade.',sus:['SUS · CEAF','RENAME inclui clozapina no CEAF, com PCDT para doença de Parkinson, entre outros. A REMUME SP lista apresentação de 100 mg hospitalar.'],restricted:true,sources:['pd','nice','beers']},
};

const pricing = {
  "sertraline": {
    "strength": "50 mg",
    "qty": 30,
    "offers": [
      [
        "Pague Menos",
        22.29,
        "https://www.paguemenos.com.br/cloridrato-de-sertralina-50mg-com-30-comprimidos-generico-ems/p"
      ],
      [
        "Drogasil",
        20.39,
        "https://www.drogasil.com.br/sertralina-50mg-globo-genericos-30-comprimidos-c1-999302.html"
      ]
    ]
  },
  "escitalopram": {
    "strength": "10 mg",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        42.99,
        "https://www.drogasil.com.br/oxalato-de-escitalopram-10mg-ems-genericos-30-comprimidos-revestidos-c1.html"
      ],
      [
        "Pague Menos",
        28.79,
        "https://www.paguemenos.com.br/oxalato-de-escitalopram-10mg-com-30-comprimidos-generico-ems/p"
      ]
    ]
  },
  "bupropion": {
    "strength": "150 mg · LP 12 h",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        51.99,
        "https://www.drogasil.com.br/cloridrato-de-bupropiona-150mg-eurofarma-generico-30-comprimidos-revestidos.html"
      ],
      [
        "Pague Menos",
        76.29,
        "https://www.paguemenos.com.br/bupropiona-150mg-30-comprimidos-generico-eurofarma/p"
      ]
    ]
  },
  "duloxetine": {
    "strength": "30 mg",
    "qty": 30,
    "offers": [
      [
        "Pague Menos · EMS",
        62.49,
        "https://www.paguemenos.com.br/cloridrato-de-duloxetina-30mg-com-30-capsulas-generico-ems/p"
      ],
      [
        "Pague Menos · Biosintética",
        60.99,
        "https://www.paguemenos.com.br/cloridrato-de-duloxetina-30mg-com-30-capsulas-generico-biosintetica/p"
      ],
      [
        "Pague Menos · União Química",
        65.99,
        "https://www.paguemenos.com.br/cloridrato-de-duloxetina-30mg-30-capsulas-dura-uniao-quimica-generico/p"
      ]
    ]
  },
  "mirtazapine": {
    "strength": "15 mg · orodispersível",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        64.99,
        "https://www.drogasil.com.br/mirtazapina-15mg-nova-quimica-genericos-30-comprimidos-orodispersiveis-c1.html"
      ],
      [
        "Pague Menos",
        49.79,
        "https://www.paguemenos.com.br/mirtazapina-15mg-com-30-comprimidos-generico-ems/p"
      ]
    ]
  },
  "fluoxetine": {
    "strength": "20 mg · cápsula",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        8.35,
        "https://www.drogasil.com.br/cloridrato-de-fluoxetina-20mg-ems-generico-30-capsulas-c1.html"
      ],
      [
        "Pague Menos",
        6.89,
        "https://www.paguemenos.com.br/cloridrato-de-fluoxetina-20mg-com-30-capsulas-generico-ems/p"
      ]
    ]
  },
  "citalopram": {
    "strength": "20 mg",
    "qty": 30,
    "offers": [
      [
        "Pague Menos",
        18.79,
        "https://www.paguemenos.com.br/citalopram-20mg-com-30-comprimidos-genericos-e-media-s/p"
      ],
      [
        "Drogasil",
        13.8,
        "https://www.drogasil.com.br/citalopram-20-mg-medley-generico-30-comprimidos.html"
      ],
      [
        "Panvel",
        18.99,
        "https://www.panvel.com/panvel/bromidrato-citalopram-20mg-30-comprimidos-revestidos-ems-generico-c1/p-542630"
      ]
    ]
  },
  "risperidone": {
    "strength": "1 mg",
    "qty": 30,
    "offers": [
      [
        "Panvel",
        25.99,
        "https://www.panvel.com/panvel/risperidona-1mg-30-comprimidos-revestidos-geolab-generico-c1/p-98348"
      ],
      [
        "Pague Menos",
        11.59,
        "https://www.paguemenos.com.br/risperidona-1mg-com-30-comprimidos-generico-biosintetica/p"
      ],
      [
        "Drogasil",
        15.49,
        "https://www.drogasil.com.br/risperidona-1mg-globo-genericos-30-comprimidos-c1-995637.html"
      ]
    ]
  },
  "quetiapine": {
    "strength": "25 mg",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        14.69,
        "https://www.drogasil.com.br/hemifumarato-de-quetiapina-25mg-ache-genericos-com-30-comprimidos-revestidos-c1.html"
      ],
      [
        "Pague Menos",
        21.79,
        "https://www.paguemenos.com.br/hemifumarato-de-quetiapina-25mg-com-30-comprimos-generico-ems/p"
      ]
    ]
  },
  "trazodone": {
    "strength": "50 mg",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        56.79,
        "https://www.drogasil.com.br/trazodona-50mg-zydus-genericos-30-comprimidos-revestidos-c1.html"
      ]
    ]
  },
  "lithium": {
    "strength": "300 mg",
    "qty": 60,
    "offers": [
      [
        "Drogasil",
        29.99,
        "https://www.drogasil.com.br/carbonato-de-litio-300mg-eurofarma-genericos-60-comprimidos.html"
      ],
      [
        "Pague Menos",
        26.29,
        "https://www.paguemenos.com.br/gn-carbonato-litio-300mg-60cp/p"
      ]
    ]
  },
  "lamotrigine": {
    "strength": "25 mg",
    "qty": 30,
    "observedAt": "23/12/2026",
    "offers": [
      [
        "Drogasil",
        18.89,
        "https://www.drogasil.com.br/lamotrigina-25mg-eurofarma-generico-30-comprimidos-c1.html"
      ],
      [
        "Drogasil · Prati-Donaduzzi",
        15.20,
        "https://www.drogasil.com.br/lamotrigina-25mg-prati-donaduzzi-genericos-com-30-comprimidos-c1.html"
      ]
    ]
  },
  "valproate": {
    "strength": "Divalproato 250 mg · LP",
    "qty": 30,
    "offers": [
      [
        "Panvel",
        38.49,
        "https://www.panvel.com/panvel/divalproato-sodio-250mg-30-comprimidos-liberacao-prolongada-eurofarma-generico-c1/p-95330"
      ],
      [
        "Drogasil",
        32.99,
        "https://www.drogasil.com.br/divalproato-de-sodio-250mg-eurofarma-genericos-30-comprimidos-de-liberacao-prolongada-c1.html"
      ]
    ]
  },
  "clozapine": {
    "strength": "25 mg · Pinazan",
    "qty": 30,
    "offers": [
      [
        "Drogasil",
        65.32,
        "https://www.drogasil.com.br/pinazan-25-mg-30-comprimidos.html"
      ],
      [
        "Panvel",
        57.08,
        "https://www.panvel.com/panvel/espaco-da-marca/pinazam/9393"
      ]
    ]
  }
};

Object.assign(sources, {
  anvisaSleep:['Anvisa · Registro de lemborexante','https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/dayvigo-r-lemborexante-novo-registro'],
  brSleep:['Associação Brasileira do Sono · Insônia','https://pmc.ncbi.nlm.nih.gov/articles/PMC10869237/'],
  samu:['Ministério da Saúde · SAMU 192','https://www.gov.br/saude/pt-br/composicao/saes/samu-192'],
});
Object.assign(drugs, {
  aripiprazole:{name:'Aripiprazol',group:'Antipsicótico de segunda geração',profile:[0,1,1,0,1,0,0,2],uses:'Opção off-label em agitação grave no Alzheimer em cenários selecionados, após abordagem de causas e medidas psicossociais.',extra:'A acatisia pode parecer piora da agitação. Compare o sintoma-alvo antes e depois.',adverse:'Acatisia, sintomas extrapiramidais, alterações de sono e quedas. Em demência, antipsicóticos elevam risco de AVC e mortalidade.',monitor:'Rever história cerebrovascular, marcha, inquietação nova, sinais extrapiramidais e parâmetros metabólicos.',sources:['bpsd','nice','beers']},
  lemborexant:{name:'Lemborexante',group:'Antagonista dual dos receptores de orexina',profile:[0,2,0,0,0,0,0,0],uses:'Hipnótico registrado pela Anvisa para insônia com dificuldade de início ou manutenção do sono em adultos. A indicação deve ser avaliada depois de revisar causas e TCC-I.',extra:'Pode ajudar no início ou na manutenção do sono quando o tratamento farmacológico é apropriado.',adverse:'Sonolência residual, quedas, paralisia do sono e comportamentos complexos durante o sono. Interage com fármacos que modulam CYP3A e com depressores do SNC.',monitor:'Rever sonolência diurna, quedas, risco respiratório, interações e função hepática. É contraindicado na narcolepsia.',sources:['insomnia','anvisaSleep','brSleep']},
  melatonin:{name:'Melatonina de liberação imediata',group:'Agente cronobiológico',profile:null,uses:'Discussão condicional no transtorno comportamental do sono REM. NICE orienta não oferecer melatonina para insônia em pessoas com Alzheimer.',extra:'Visa reduzir comportamentos motores durante sonhos em um cenário específico.',adverse:'Pode causar sonolência diurna, cefaleia ou náusea. Produtos e formulações têm variabilidade.',monitor:'Rever apresentação, qualidade e regulamentação local. Monitorar lesões, comportamento noturno e vigília diurna.',sources:['rem','nice']},
});
Object.assign(pricing, {
  aripiprazole:{strength:'10 mg',qty:30,offers:[
    ['Pague Menos · Sandoz',45.99,'https://www.paguemenos.com.br/aripiprazol-10mg-com-30-comprimidos-generico-sandoz/p'],
    ['Pague Menos · EMS',74.49,'https://www.paguemenos.com.br/aripiprazol-10-mg-com-30-comprimidos-generico-ems/p'],
  ]},
  lemborexant:{strength:'5 mg · Dayvigo',qty:28,offers:[
    ['Pague Menos',219.19,'https://www.paguemenos.com.br/dayvigo-5mg-28-comprimidos-revestidos/p'],
  ]},
});
