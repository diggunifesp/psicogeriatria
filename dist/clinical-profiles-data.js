// Mark II clinical reference content, approved prototype revision 4 (20 December 2026).
// Adult dose ranges describe references; they do not replace geriatric starting doses.
const clinicalProfiles = {
  "quetiapine": {
    "name": "Quetiapina",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · liberação imediata e prolongada",
    "doses": [
      25,
      50,
      100,
      150,
      200,
      300,
      400,
      600,
      750,
      800
    ],
    "indications": [
      {
        "label": "Sedação em baixa dose",
        "min": 25,
        "max": 100,
        "status": "mech",
        "application": "sleep",
        "detail": "Antagonismo H1 e alfa-1; sedação não implica eficácia para insônia."
      },
      {
        "label": "Insônia crônica",
        "min": 25,
        "max": 100,
        "status": "avoid",
        "application": "sleep",
        "detail": "Uso off-label desaconselhado; evidência insuficiente e riscos mesmo em dose baixa."
      },
      {
        "label": "Adjuvância na depressão maior · liberação prolongada",
        "min": 150,
        "max": 300,
        "status": "est",
        "application": "resistant",
        "detail": "Faixa estudada em adjuvância; não equivale a monoterapia."
      },
      {
        "label": "Depressão bipolar",
        "min": 300,
        "max": 300,
        "status": "est",
        "application": "bipolar",
        "detail": "Dose de referência adulta com evidência; não depende de doses antipsicóticas máximas."
      },
      {
        "label": "Esquizofrenia · liberação prolongada",
        "min": 400,
        "max": 800,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa da bula brasileira da formulação de liberação prolongada; não extrapolar para BPSD."
      },
      {
        "label": "Mania bipolar",
        "min": 400,
        "max": 800,
        "status": "est",
        "application": "mania",
        "detail": "Faixa adulta de referência; individualizar."
      }
    ],
    "steps": [],
    "note": "Efeitos se sobrepõem; o bloqueio H1 não desaparece ao aumentar a dose. As formulações de liberação imediata e prolongada têm perfis de liberação diferentes; não presumir que são intercambiáveis.",
    "warning": "Sedação, hipotensão ortostática, quedas e efeitos metabólicos. Em demência, antipsicóticos aumentam riscos de eventos cerebrovasculares e mortalidade; evitar uso rotineiro.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 695–702",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "DailyMed — Seroquel LI",
        "https://dailymed.nlm.nih.gov/dailymed/fda/fdaDrugXsl.cfm?setid=8ae62aaf-f8c5-417f-baac-0098369ca322"
      ],
      [
        "Bula brasileira — Seroquel/XRO (cópia)",
        "https://bulas-ecommerce.s3.sa-east-1.amazonaws.com/bula_seroquel_paciente_d95e3fc0-03fa-4e3a-83eb-2bc64657962c.pdf"
      ],
      [
        "VA/DoD — Insônia 2025",
        "https://www.healthquality.va.gov/healthquality/guidelines/cd/insomnia/i-osa-cpg_2025-guideline_final_20250915.pdf"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "PET H1 — Sato et al.",
        "https://pubmed.ncbi.nlm.nih.gov/26146015/"
      ],
      [
        "PET D₂ e 5-HT₂A — Gefvert et al.",
        "https://pubmed.ncbi.nlm.nih.gov/11313155/"
      ]
    ],
    "stahlPages": "695–702",
    "strength": "Aplicações em depressão bipolar, mania, psicose e adjuvância antidepressiva; sedação é efeito, não indicação de insônia.",
    "tags": [],
    "riskTags": [
      "Obesidade / risco metabólico",
      "Sonolência diurna"
    ],
    "monitor": "Peso, metabolismo, ortostase, sonolência, sintomas motores; ECG quando indicado.",
    "review": "Na resposta insuficiente, confirmar diagnóstico, formulação e dose/tolerabilidade; não escalar para tratar insônia isolada.",
    "timing": "Avaliar tolerabilidade precocemente; definir prazo e objetivo conforme depressão bipolar, mania, esquizofrenia ou adjuvância.",
    "interactions": "Inibidores/indutores de CYP3A4; sedativos e anti-hipertensivos. Potencialização apenas em quadro e formulação apropriados.",
    "cautions": [
      "Quedas / ortostase",
      "QT prolongado",
      "Polifarmácia",
      "Parkinsonismo / corpos de Lewy"
    ]
  },
  "trazodone": {
    "name": "Trazodona",
    "kind": "dose",
    "formulation": "Antidepressivo serotoninérgico · liberação imediata",
    "doses": [
      25,
      50,
      75,
      100,
      150,
      200,
      300,
      400
    ],
    "indications": [
      {
        "label": "Sedação em baixa dose",
        "min": 25,
        "max": 100,
        "status": "mech",
        "application": "sleep",
        "detail": "Efeitos anti-histamínicos e alfa-adrenérgicos; risco de ortostase."
      },
      {
        "label": "Insônia crônica",
        "min": 25,
        "max": 100,
        "status": "avoid",
        "application": "sleep",
        "detail": "AASM sugere não usar; não confundir sedação com benefício clinicamente comprovado."
      },
      {
        "label": "Depressão maior · liberação imediata",
        "min": 150,
        "max": 400,
        "status": "est",
        "application": "depression",
        "detail": "Dose inicial adulta de referência 150 mg/dia em doses divididas; máximo ambulatorial 400 mg/dia na bula americana."
      },
      {
        "label": "Distúrbios do sono na doença de Alzheimer",
        "min": 50,
        "max": 50,
        "status": "lim",
        "application": "dementiaSleep",
        "detail": "Ensaio brasileiro (30 participantes, 2 semanas); evidência de baixa certeza. Não equivale a indicação geral de insônia."
      }
    ],
    "steps": [],
    "note": "Faixas se referem à liberação imediata; a formulação de liberação prolongada necessita revisão própria.",
    "warning": "Sonolência, hipotensão ortostática, quedas, hiponatremia e interações serotoninérgicas; considerar QT e risco de priapismo.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 825–830",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "DailyMed — trazodona LI",
        "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=5bc5f266-6c0e-4b9a-b6e0-ea694928b948"
      ],
      [
        "AASM — diretriz de insônia",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC5263087/"
      ],
      [
        "Scottish Government — antidepressivos",
        "https://www.gov.scot/publications/quality-prescribing-antidepressants-guide-improvement-2024-2027/pages/7/"
      ],
      [
        "Cochrane · sono na demência",
        "https://www.cochrane.org/evidence/CD009178_medicines-sleep-problems-dementia"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "825–830",
    "strength": "Efeito sedativo; evidência limitada para alterações do sono na doença de Alzheimer.",
    "tags": [
      "Insônia"
    ],
    "riskTags": [
      "Sonolência diurna"
    ],
    "monitor": "Ortostase, quedas, sonolência, interações serotoninérgicas.",
    "review": "Se a queixa é insônia, reavaliar causas e intervenções não farmacológicas antes de ajustar.",
    "timing": "Diferenciar efeito sedativo precoce de resposta antidepressiva; revisar sono e quedas em curto prazo. Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Outros serotoninérgicos, agentes que prolongam QT e depressores do SNC.",
    "cautions": [
      "Quedas / ortostase",
      "QT prolongado",
      "Polifarmácia"
    ]
  },
  "mirtazapine": {
    "name": "Mirtazapina",
    "kind": "dose",
    "formulation": "Antidepressivo noradrenérgico e serotoninérgico",
    "doses": [
      7.5,
      15,
      22.5,
      30,
      45
    ],
    "indications": [
      {
        "label": "Sonolência / ação H1",
        "min": 7.5,
        "max": 45,
        "status": "mech",
        "application": "sleep",
        "detail": "A sedação pode ocorrer em toda a faixa. Não está estabelecido que aumentar a dose reduza a sonolência."
      },
      {
        "label": "Insônia crônica em idosos (MIRAGE)",
        "min": 7.5,
        "max": 7.5,
        "status": "lim",
        "application": "sleep",
        "detail": "Ensaio de 28 dias, 60 idosos; uso off-label, benefício em curto prazo e limitações de tolerabilidade."
      },
      {
        "label": "Depressão maior",
        "min": 15,
        "max": 45,
        "status": "est",
        "application": "depression",
        "detail": "Faixa adulta de bula; o aumento da dose não garante resposta ou menor sedação."
      }
    ],
    "steps": [],
    "note": "O perfil H1 não permite inferir uma curva inversa dose–sedação.",
    "warning": "Sedação, aumento do apetite/peso, quedas e hiponatremia. Não aumentar dose apenas com a expectativa de reduzir sonolência.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 525–530",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "DailyMed — mirtazapina",
        "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=bb134141-6069-4b86-abac-7783bf5df60d"
      ],
      [
        "BC Provincial Academic Detailing — incerteza dose–sedação",
        "https://www2.gov.bc.ca/assets/gov/health/practitioner-pro/provincial-academic-detailing-service/pad-refills/pad_refills_march_2021_mirtazapine.pdf"
      ],
      [
        "Diretriz brasileira de insônia",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10869237/"
      ],
      [
        "MIRAGE · ensaio 2025",
        "https://pubmed.ncbi.nlm.nih.gov/40135470/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "525–530",
    "strength": "Pode favorecer depressão acompanhada de insônia ou redução de apetite.",
    "tags": [
      "Insônia",
      "Baixo apetite"
    ],
    "riskTags": [
      "Sonolência diurna",
      "Obesidade / risco metabólico"
    ],
    "monitor": "Peso, ingestão, sonolência, quedas e sódio quando indicado.",
    "review": "Não aumentar apenas para tentar reduzir sedação; revisar resposta depressiva e tolerabilidade.",
    "timing": "Sedação e apetite podem mudar antes do humor; revisar tolerabilidade e resposta depressiva separadamente. Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Sedativos e álcool; avaliar outros fármacos serotoninérgicos e medicamentos que favorecem ganho ponderal.",
    "cautions": [
      "Quedas / ortostase",
      "Polifarmácia",
      "Insuficiência renal"
    ]
  },
  "venlafaxine": {
    "name": "Venlafaxina",
    "kind": "dose",
    "formulation": "IRSN · liberação prolongada",
    "doses": [
      37.5,
      75,
      112.5,
      150,
      187.5,
      225
    ],
    "indications": [
      {
        "label": "Ação serotoninérgica",
        "min": 37.5,
        "max": 225,
        "status": "mech",
        "application": "depression",
        "detail": "Inibição de SERT presente mesmo em doses menores."
      },
      {
        "label": "Aumento da ação noradrenérgica",
        "min": 150,
        "max": 225,
        "status": "mech",
        "application": "depression",
        "detail": "Estudo de ocupação cerebral por PET sugere maior ocupação relacionada à dose; não existe ponto de corte farmacológico rígido."
      },
      {
        "label": "Depressão maior · liberação prolongada",
        "min": 75,
        "max": 225,
        "status": "est",
        "application": "depression",
        "detail": "Faixa adulta usual de referência; 37,5 mg pode ser introdução, conforme bula."
      },
      {
        "label": "Ansiedade generalizada · liberação prolongada",
        "min": 75,
        "max": 225,
        "status": "est",
        "application": "anxiety",
        "detail": "Faixa de referência adulta da formulação de liberação prolongada."
      }
    ],
    "steps": [],
    "note": "Maior ocupação de NET não significa automaticamente superioridade clínica ou indicação adicional.",
    "warning": "Monitorar pressão arterial: elevação relacionada à dose. Observar hiponatremia, sangramento, interações e sintomas de descontinuação; ajustar em disfunção renal/hepática.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 873–878",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "DailyMed — Effexor XR",
        "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c848a5d8-ba94-4c84-80e3-0bf35fb8e32e"
      ],
      [
        "PET — ocupação NET dependente da dose",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC6441126/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "873–878",
    "strength": "Perfil serotoninérgico e noradrenérgico relacionado à exposição; opção para depressão e TAG.",
    "tags": [],
    "riskTags": [],
    "monitor": "Pressão arterial, função renal/hepática, sódio e sintomas de descontinuação.",
    "review": "Revisar resposta/tolerabilidade antes de mudar dose; planejar retirada gradual.",
    "timing": "Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Outros serotoninérgicos, anticoagulantes/antiagregantes e medicamentos que elevam pressão; evitar associação com IMAO.",
    "cautions": [
      "Hipertensão",
      "Insuficiência renal",
      "Polifarmácia"
    ]
  },
  "amisulpride": {
    "name": "Amissulprida",
    "kind": "dose",
    "formulation": "Antipsicótico benzamídico · Socian 50/200 mg",
    "doses": [
      50,
      100,
      150,
      200,
      300,
      400,
      600,
      800
    ],
    "indications": [
      {
        "label": "Modulação D2/D3 em faixa menor",
        "min": 50,
        "max": 300,
        "status": "mech",
        "application": "none",
        "detail": "Hipótese de bloqueio preferencial pré-sináptico; não é um limiar de ocupação comprovado."
      },
      {
        "label": "Distimia",
        "min": 50,
        "max": 50,
        "status": "est",
        "application": "dysthymia",
        "detail": "O Stahl descreve 50 mg/dia; a bula brasileira contempla distimia. Não extrapolar para depressão maior."
      },
      {
        "label": "Sintomas negativos",
        "min": 50,
        "max": 300,
        "status": "est",
        "application": "negative",
        "detail": "Faixa do guia para sintomas negativos; diferenciar sintomas primários de depressão, sedação e parkinsonismo."
      },
      {
        "label": "Esquizofrenia com sintomas positivos",
        "min": 400,
        "max": 800,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa adulta de referência do Stahl, não alvo para idosos."
      }
    ],
    "steps": [],
    "note": "O mecanismo dose-dependente é uma hipótese farmacológica, não uma curva de eficácia.",
    "warning": "Prolongamento de QT, hiperprolactinemia, sintomas extrapiramidais e acúmulo na disfunção renal. Avaliar ECG, eletrólitos e função renal.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 17–24",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula Socian (cópia)",
        "https://uploads.consultaremedios.com.br/drug_leaflet/Bula-Socian-Paciente-Consulta-Remedios.pdf"
      ],
      [
        "Sanofi · retomada do abastecimento 50 mg",
        "https://www.sanofi.com.br/pt/noticias/informacoes-de-produtos/2026-07-16-comunicado-sobre-o-abastecimento-do-medicamento-socian-amissulprida-50mg-comprimidos"
      ]
    ],
    "stahlPages": "17–24",
    "strength": "Distimia e sintomas negativos em faixas menores, sem equivalência a tratamento de depressão maior.",
    "tags": [],
    "riskTags": [],
    "monitor": "ECG, eletrólitos, função renal, prolactina e sintomas motores.",
    "review": "Confirmar se sintomas negativos são primários ou secundários a depressão, sedação ou parkinsonismo.",
    "timing": "Reavaliar a indicação específica, tolerabilidade e objetivos; não acelerar dose apenas por ausência de efeito imediato.",
    "interactions": "Agentes que prolongam QT e fármacos dopaminérgicos; atenção à função renal.",
    "cautions": [
      "QT prolongado",
      "Insuficiência renal",
      "Parkinsonismo / corpos de Lewy",
      "Polifarmácia"
    ]
  },
  "sulpiride": {
    "name": "Sulpirida",
    "kind": "dose",
    "formulation": "Antipsicótico benzamídico · Equilid",
    "doses": [
      50,
      100,
      150,
      200,
      300,
      400,
      600,
      800
    ],
    "indications": [
      {
        "label": "Modulação D2 em faixa menor",
        "min": 50,
        "max": 300,
        "status": "mech",
        "application": "none",
        "detail": "Hipótese de modulação pré-sináptica em doses menores; efeitos podem coexistir."
      },
      {
        "label": "Estados neuróticos depressivos",
        "min": 100,
        "max": 200,
        "status": "est",
        "application": "dysthymia",
        "detail": "Faixa descrita na bula brasileira; o Stahl descreve faixa antidepressiva de 150–300 mg. Não equivale a primeira linha para TDM."
      },
      {
        "label": "Sintomas negativos",
        "min": 50,
        "max": 300,
        "status": "lim",
        "application": "negative",
        "detail": "Faixa descrita no Stahl; benefício e adequação dependem do diagnóstico e de tolerabilidade."
      },
      {
        "label": "Esquizofrenia",
        "min": 400,
        "max": 800,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa adulta de bula brasileira."
      }
    ],
    "steps": [],
    "note": "A mudança do efeito com a dose não é abrupta; as evidências para quadros depressivos são limitadas.",
    "warning": "QT, sintomas extrapiramidais, hiperprolactinemia e ajuste renal. Evitar uso rotineiro em demência.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 773–778",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula profissional Equilid (cópia)",
        "https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Equilid-Profissional-Consulta-Remedios.pdf"
      ]
    ],
    "stahlPages": "773–778",
    "strength": "Faixas diferentes descritas em estados depressivos específicos e esquizofrenia.",
    "tags": [],
    "riskTags": [],
    "monitor": "Função renal, QT, prolactina, efeitos motores.",
    "review": "Não extrapolar a indicação de bula para depressão maior refratária.",
    "timing": "Reavaliar a indicação específica, tolerabilidade e objetivos; não acelerar dose apenas por ausência de efeito imediato.",
    "interactions": "Agentes que prolongam QT, dopaminérgicos e outros sedativos; atenção à função renal.",
    "cautions": [
      "QT prolongado",
      "Insuficiência renal",
      "Parkinsonismo / corpos de Lewy",
      "Polifarmácia"
    ]
  },
  "doxepinLow": {
    "name": "Doxepina",
    "kind": "dose",
    "formulation": "Antidepressivo tricíclico · manipulação no Brasil (diretriz 2023)",
    "doses": [
      3,
      6,
      10,
      25,
      50,
      75,
      100,
      150
    ],
    "indications": [
      {
        "label": "Antagonismo H1 relativamente seletivo",
        "min": 3,
        "max": 6,
        "status": "mech",
        "application": "none",
        "detail": "Faixa de baixa dose associada ao efeito hipnótico."
      },
      {
        "label": "Insônia de manutenção",
        "min": 3,
        "max": 6,
        "status": "lim",
        "application": "sleep",
        "detail": "Off-label no Brasil; diretriz brasileira descreve melhor evidência para manutenção, com manipulação e incerteza farmacocinética."
      },
      {
        "label": "Critério de evitação Beers > 6 mg",
        "min": 10,
        "max": 150,
        "status": "avoid",
        "application": "none",
        "detail": "O critério se aplica a qualquer dose acima de 6 mg/dia; maior carga anticolinérgica, sedação e ortostase.",
        "greaterThan": 6
      },
      {
        "label": "Faixa antidepressiva do Stahl",
        "min": 75,
        "max": 150,
        "status": "avoid",
        "application": "depression",
        "detail": "Faixa adulta do guia, não opção preferencial em idosos; evitar pela carga anticolinérgica."
      }
    ],
    "steps": [],
    "note": "A seletividade H1 em dose baixa é distinta do perfil tricíclico em doses antidepressivas.",
    "warning": "Acima de 6 mg/dia: potencialmente inapropriada em idosos (Beers). Mesmo em baixa dose avaliar sonolência, retenção urinária e interações; não há equivalência comprovada entre preparação manipulada e industrializada.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 269–275",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Diretriz brasileira de insônia 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10869237/"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "269–275",
    "strength": "Baixa dose pode ser considerada para insônia de manutenção, com evidência e formulação específicas.",
    "tags": [
      "Insônia"
    ],
    "riskTags": [
      "Sonolência diurna"
    ],
    "monitor": "Sedação residual, quedas, retenção urinária e carga anticolinérgica; conferir manipulação.",
    "review": "Acima de 6 mg/dia aplica-se critério de evitação Beers; não escalar para tratar insomnia isolada.",
    "timing": "Reavaliar a indicação específica, tolerabilidade e objetivos; não acelerar dose apenas por ausência de efeito imediato.",
    "interactions": "Anticolinérgicos, sedativos e interações metabólicas; não equiparar preparação manipulada à industrializada.",
    "cautions": [
      "Quedas / ortostase",
      "Constipação / retenção urinária",
      "Polifarmácia"
    ]
  },
  "aripiprazole": {
    "name": "Aripiprazol",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · agonista parcial D2",
    "doses": [
      2,
      2.5,
      5,
      10,
      15,
      20,
      30
    ],
    "indications": [
      {
        "label": "Potencialização antidepressiva",
        "min": 2,
        "max": 15,
        "status": "lim",
        "application": "resistant",
        "detail": "Ensaio em idosos com depressão resistente; faixa estudada, não monoterapia. Confirmar bula brasileira da formulação."
      },
      {
        "label": "Esquizofrenia",
        "min": 15,
        "max": 30,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa usual no Stahl; não limiar obrigatório para resposta."
      },
      {
        "label": "Mania",
        "min": 15,
        "max": 30,
        "status": "est",
        "application": "mania",
        "detail": "Faixa adulta do guia; individualizar."
      }
    ],
    "steps": [],
    "note": "A dose de potencialização pode sobrepor-se à antipsicótica; não demonstra um novo mecanismo em ponto fixo.",
    "warning": "Acatisia, parkinsonismo, ativação e alterações de controle de impulsos. Evitar antipsicóticos de rotina em demência.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 55–66",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Ensaio em depressão resistente tardia",
        "https://pubmed.ncbi.nlm.nih.gov/26423182/"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "55–66",
    "strength": "Possibilidade de potencialização da depressão resistente com evidência geriátrica.",
    "tags": [],
    "riskTags": [],
    "monitor": "Acatisia, sintomas motores, ativação, metabolismo e impulsividade.",
    "review": "Confirmar ensaio antidepressivo adequado e reavaliar benefício versus acatisia.",
    "timing": "Reavaliar acatisia/ativação cedo e benefício antidepressivo ao longo do ensaio.",
    "interactions": "Interações CYP2D6/CYP3A4; quando usado para potencialização, manter avaliação do antidepressivo de base.",
    "cautions": [
      "Parkinsonismo / corpos de Lewy",
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "clozapine": {
    "name": "Clozapina",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · monitorização obrigatória",
    "doses": [
      6.25,
      12.5,
      25,
      50,
      100,
      200,
      300,
      450
    ],
    "indications": [
      {
        "label": "Psicose associada à doença de Parkinson",
        "min": 6.25,
        "max": 50,
        "status": "lim",
        "application": "parkinson",
        "detail": "Ensaio em pacientes com Parkinson, dose média 24,7 mg. Uso especializado, com monitorização hematológica e avaliação de disponibilidade da apresentação."
      },
      {
        "label": "Esquizofrenia resistente",
        "min": 300,
        "max": 450,
        "status": "est",
        "application": "resistantPsychosis",
        "detail": "Faixa adulta usual; resposta, concentração plasmática e tolerância orientam individualização. Não é meta universal."
      }
    ],
    "steps": [],
    "note": "O mesmo efeito clínico antipsicótico pode ocorrer em faixas muito diferentes, conforme a etiologia da psicose.",
    "warning": "Risco de neutropenia/agranulocitose, miocardite, constipação grave/íleo, hipotensão, convulsões e sedação. Monitorização hematológica obrigatória conforme protocolo vigente. Não iniciar/reiniciar sem avaliação especializada.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 191–200",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Parkinson Study Group · ensaio randomizado",
        "https://pubmed.ncbi.nlm.nih.gov/10072410/"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "191–200",
    "strength": "Opção especializada para esquizofrenia resistente e psicose no Parkinson em faixa específica.",
    "tags": [],
    "riskTags": [
      "Sonolência diurna",
      "Obesidade / risco metabólico"
    ],
    "monitor": "Hemograma conforme protocolo; intestino, ortostase, infecção, sinais cardíacos e sedação.",
    "review": "Não iniciar/reiniciar sem protocolo; constipação grave e sinais de infecção exigem avaliação.",
    "timing": "Seguir protocolo de monitorização desde o início; avaliação especializada de resposta e sinais de toxicidade.",
    "interactions": "Alterações do tabagismo, inibidores/indutores metabólicos, sedativos, anticolinérgicos e fármacos mielossupressores. Revisão especializada.",
    "cautions": [
      "Constipação / retenção urinária",
      "Quedas / ortostase",
      "Polifarmácia"
    ]
  },
  "risperidone": {
    "name": "Risperidona",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · via oral",
    "doses": [
      0.25,
      0.5,
      1,
      1.5,
      2,
      3,
      4,
      6,
      8
    ],
    "indications": [
      {
        "label": "Agitação, agressividade ou psicose na doença de Alzheimer",
        "min": 0.5,
        "max": 2,
        "status": "est",
        "application": "bpsd",
        "detail": "Bula brasileira: dose diária inicial total 0,5 mg, usual 1 mg, até 2 mg em casos selecionados. Somente após avaliação de causas e medidas não farmacológicas; risco de AVC e mortalidade."
      },
      {
        "label": "Esquizofrenia",
        "min": 2,
        "max": 8,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa adulta de referência do Stahl, não faixa de BPSD."
      },
      {
        "label": "Mania",
        "min": 2,
        "max": 6,
        "status": "est",
        "application": "mania",
        "detail": "Faixa usual de bula brasileira em adultos."
      }
    ],
    "steps": [],
    "note": "Faixas por indicação podem sobrepor-se; não representam intensidades de efeito.",
    "warning": "Risco de eventos cerebrovasculares e mortalidade em demência, sintomas extrapiramidais, hiperprolactinemia e ortostase. Evitar em Parkinson e demência com corpos de Lewy. Reavaliar necessidade e duração.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 713–724",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula profissional Risperdal BR",
        "https://assets.jnjlabels.com/innovativemedicine/latam/brasil/risperdal-pub-vp-comp.pdf"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "713–724",
    "strength": "Indicação brasileira selecionada para agitação, agressividade ou psicose associada a Alzheimer.",
    "tags": [],
    "riskTags": [],
    "monitor": "Sintomas motores, ortostase, prolactina, metabolismo, AVC e necessidade de manutenção.",
    "review": "Em demência: avaliar causas reversíveis, gravidade e alternativas não farmacológicas; reavaliar tentativa de redução.",
    "timing": "Em BPSD, reavaliar regularmente a necessidade e tentativa de redução quando apropriada.",
    "interactions": "Interações CYP2D6, outros sedativos e anti-hipertensivos; pode antagonizar levodopa.",
    "cautions": [
      "Parkinsonismo / corpos de Lewy",
      "Quedas / ortostase",
      "Insuficiência renal",
      "QT prolongado",
      "Polifarmácia"
    ]
  },
  "amitriptyline": {
    "name": "Amitriptilina",
    "kind": "dose",
    "formulation": "Antidepressivo tricíclico · via oral",
    "doses": [
      10,
      12.5,
      25,
      50,
      75,
      100,
      150
    ],
    "indications": [
      {
        "label": "Dor neuropática",
        "min": 10,
        "max": 50,
        "status": "avoid",
        "application": "pain",
        "detail": "O PCDT de dor crônica descreve 10–50 mg/dia para idosos; a carga anticolinérgica e ortostase favorecem alternativas. Faixa de referência, não recomendação."
      },
      {
        "label": "Faixa antidepressiva do Stahl",
        "min": 50,
        "max": 150,
        "status": "avoid",
        "application": "depression",
        "detail": "Faixa adulta de referência; potencialmente inapropriada em idosos conforme Beers."
      }
    ],
    "steps": [],
    "note": "As indicações podem ter faixas diferentes, mas a carga anticolinérgica permanece relevante mesmo em doses menores.",
    "warning": "Potencialmente inapropriada em idosos: efeitos anticolinérgicos, sedação, hipotensão, quedas, retenção urinária, constipação e risco cardíaco.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 25–32",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "NICE · dor neuropática em adultos",
        "https://www.nice.org.uk/guidance/cg173"
      ],
      [
        "PCDT brasileiro · dor crônica",
        "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-resumido-da-dor-cronica"
      ]
    ],
    "stahlPages": "25–32",
    "strength": "Ação analgésica em dor neuropática; potencialmente inapropriada em idosos.",
    "tags": [
      "Dor neuropática"
    ],
    "riskTags": [
      "Sonolência diurna"
    ],
    "monitor": "Carga anticolinérgica, ECG quando indicado, quedas, constipação, retenção.",
    "review": "Preferir alternativas quando possível, sem escalar apenas por persistência de dor.",
    "timing": "Reavaliar a indicação específica, tolerabilidade e objetivos; não acelerar dose apenas por ausência de efeito imediato.",
    "interactions": "Outros anticolinérgicos, agentes que prolongam QT, sedativos e interações serotoninérgicas.",
    "cautions": [
      "Constipação / retenção urinária",
      "Quedas / ortostase",
      "QT prolongado",
      "Polifarmácia"
    ]
  },
  "lurasidone": {
    "name": "Lurasidona",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · via oral",
    "doses": [
      20,
      40,
      60,
      80
    ],
    "indications": [
      {
        "label": "Depressão bipolar",
        "min": 20,
        "max": 60,
        "status": "est",
        "application": "bipolar",
        "detail": "Faixa usual descrita no Stahl, não máximo autorizado."
      },
      {
        "label": "Esquizofrenia",
        "min": 40,
        "max": 80,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa usual no Stahl; há sobreposição entre as indicações."
      }
    ],
    "steps": [],
    "note": "Faixas usuais se sobrepõem. A administração com alimento é essencial para exposição adequada.",
    "warning": "Acatisia, sintomas extrapiramidais, sedação; revisar interação com inibidores/indutores de CYP3A4 e função renal/hepática.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 473–480",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula brasileira Latuda",
        "https://daiichisankyo.com.br/produtos/latuda/"
      ]
    ],
    "stahlPages": "473–480",
    "strength": "Depressão bipolar e esquizofrenia; menor preocupação metabólica relativa não significa risco zero.",
    "tags": [],
    "riskTags": [],
    "monitor": "Peso, glicemia, lipídios, acatisia, sintomas motores e ingestão com alimento.",
    "review": "Revisar refeição concomitante, interações CYP3A4 e tolerabilidade.",
    "timing": "Reavaliar tolerabilidade e ingestão com alimento nas primeiras consultas; resposta por indicação.",
    "interactions": "Interações importantes com inibidores/indutores de CYP3A4; observar administração com alimento.",
    "cautions": [
      "Polifarmácia",
      "Insuficiência renal",
      "Parkinsonismo / corpos de Lewy",
      "Quedas / ortostase"
    ]
  },
  "olanzapine": {
    "name": "Olanzapina",
    "kind": "dose",
    "formulation": "Antipsicótico atípico · via oral",
    "doses": [
      2.5,
      5,
      7.5,
      10,
      15,
      20
    ],
    "indications": [
      {
        "label": "Náuseas e vômitos crônicos no câncer avançado",
        "min": 5,
        "max": 5,
        "status": "lim",
        "application": "nausea",
        "detail": "Ensaio piloto randomizado; uso paliativo específico, não indicação geral ou rotina."
      },
      {
        "label": "Esquizofrenia",
        "min": 10,
        "max": 20,
        "status": "est",
        "application": "psychosis",
        "detail": "Faixa oral usual no Stahl, não alvo universal."
      },
      {
        "label": "Mania",
        "min": 10,
        "max": 20,
        "status": "est",
        "application": "mania",
        "detail": "Faixa adulta usual; considerar tolerabilidade."
      }
    ],
    "steps": [],
    "note": "Usos em populações distintas; não há transição farmacológica rígida.",
    "warning": "Sedação, ortostase, efeitos metabólicos e anticolinérgicos. Em demência, antipsicóticos aumentam risco de AVC e mortalidade.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 577–586",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Ensaio piloto em câncer avançado",
        "https://pubmed.ncbi.nlm.nih.gov/32379269/"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "577–586",
    "strength": "Uso antipsicótico e antiemético paliativo em população específica.",
    "tags": [],
    "riskTags": [
      "Obesidade / risco metabólico",
      "Sonolência diurna"
    ],
    "monitor": "Peso, glicemia/lipídios, ortostase, constipação, efeitos motores e sedação.",
    "review": "Evitar uso de rotina em demência; no cenário paliativo reavaliar sintoma e sedação.",
    "timing": "No uso paliativo, reavaliar náusea em curto prazo e sedação; na psicose/mania, definir objetivo específico.",
    "interactions": "Outros sedativos e anticolinérgicos, mudanças no tabagismo e interações metabólicas.",
    "cautions": [
      "Obesidade / risco metabólico",
      "Quedas / ortostase",
      "Constipação / retenção urinária",
      "Parkinsonismo / corpos de Lewy"
    ]
  },
  "haloperidol": {
    "name": "Haloperidol",
    "kind": "clinical",
    "formulation": "Antipsicótico típico",
    "doses": [],
    "indications": [
      {
        "label": "Esquizofrenia / psicose primária",
        "min": null,
        "max": null,
        "status": "est",
        "application": "psychosis",
        "detail": "Efeito antipsicótico; a dose deve considerar via, indicação e tolerabilidade.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Delirium com sofrimento grave ou risco imediato",
        "min": null,
        "max": null,
        "status": "lim",
        "application": "delirium",
        "detail": "Somente situações excepcionais após tratar causas e medidas não farmacológicas; não trata a causa do delirium. Evitar em Parkinson/DCL.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Não há limiar confiável entre controle de agitação e efeito antipsicótico; não criar curva numérica de risco.",
    "warning": "Parkinsonismo, acatisia, QT, discinesia tardia e síndrome neuroléptica maligna; risco maior em demência.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 361–368",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "NICE Delirium",
        "https://www.nice.org.uk/guidance/cg103"
      ]
    ],
    "stahlPages": "361–368",
    "strength": "Controle antipsicótico em contextos selecionados, não tratamento de rotina do delirium.",
    "tags": [],
    "riskTags": [],
    "monitor": "ECG conforme risco, rigidez, acatisia, sedação, deglutição e quedas.",
    "review": "Reavaliar causas do delirium e necessidade diariamente; evitar em Parkinson/DCL.",
    "timing": "No delirium, reavaliação diária e uso excepcional pelo menor tempo; NICE descreve geralmente uma semana ou menos.",
    "interactions": "Agentes que prolongam QT, levodopa e outros fármacos com efeito extrapiramidal.",
    "cautions": [
      "QT prolongado",
      "Parkinsonismo / corpos de Lewy",
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "bupropion": {
    "name": "Bupropiona",
    "kind": "clinical",
    "formulation": "Antidepressivo noradrenérgico e dopaminérgico",
    "doses": [],
    "indications": [
      {
        "label": "Depressão maior",
        "min": null,
        "max": null,
        "status": "est",
        "application": "depression",
        "detail": "Perfil relativamente ativador; revisar ansiedade, insônia e risco convulsivo.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Cessação do tabagismo",
        "min": null,
        "max": null,
        "status": "est",
        "application": "smoking",
        "detail": "A indicação depende da apresentação específica e da bula.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Formulações e indicações distintas; risco convulsivo relacionado à dose, mas não há limiar de segurança individual.",
    "warning": "Insônia, hipertensão, ativação; contraindicações incluem transtornos convulsivos e anorexia/bulimia. Confirmar limites da formulação.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 119–124",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula eletrônica Anvisa",
        "https://consultas.anvisa.gov.br/#/bulario/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "119–124",
    "strength": "Perfil relativamente ativador em depressão; pode favorecer quadros com fadiga.",
    "tags": [
      "Fadiga"
    ],
    "riskTags": [
      "Baixo apetite",
      "Insônia"
    ],
    "monitor": "Pressão arterial, sono, ansiedade, peso e fatores de risco convulsivo.",
    "review": "Revisar formulação, adesão e tolerabilidade; não extrapolar para fadiga sem depressão.",
    "timing": "Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Inibe CYP2D6; revisar fármacos que diminuem limiar convulsivo e outras formulações de bupropiona.",
    "cautions": [
      "Hipertensão",
      "Polifarmácia"
    ]
  },
  "gabapentin": {
    "name": "Gabapentina",
    "kind": "clinical",
    "formulation": "Gabapentinoide · eliminação renal",
    "doses": [],
    "indications": [
      {
        "label": "Dor neuropática",
        "min": null,
        "max": null,
        "status": "est",
        "application": "pain",
        "detail": "Uso analgésico em quadros apropriados; exposição depende da função renal.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Sem limiar validado entre analgesia e sedação; o Stahl descreve sedação e ataxia dependentes da dose.",
    "warning": "Sonolência, ataxia, queda, edema; ajustar à função renal e evitar associação rotineira com opioides.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 345–350",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "345–350",
    "strength": "Analgesia em dor neuropática específica.",
    "tags": [
      "Dor neuropática"
    ],
    "riskTags": [
      "Opioides / depressores do SNC",
      "Sonolência diurna"
    ],
    "monitor": "Função renal, sonolência, marcha, edema e uso de depressores do SNC.",
    "review": "Reavaliar analgesia e função; não escalar se sedação/ataxia limitar.",
    "timing": "Reavaliar dor, função e efeitos adversos antes de qualquer aumento.",
    "interactions": "Opioides e outros depressores do SNC: risco de sedação e depressão respiratória; revisar função renal.",
    "cautions": [
      "Quedas / ortostase",
      "Insuficiência renal",
      "Opioides / depressores do SNC"
    ]
  },
  "pregabalin": {
    "name": "Pregabalina",
    "kind": "dose",
    "formulation": "Gabapentinoide · eliminação renal",
    "doses": [
      25,
      50,
      75,
      150,
      225,
      300,
      450,
      600
    ],
    "indications": [
      {
        "label": "Dor neuropática",
        "min": 150,
        "max": 600,
        "status": "est",
        "application": "pain",
        "detail": "Faixa adulta de bula com função renal preservada; não é meta geriátrica."
      },
      {
        "label": "Ansiedade generalizada",
        "min": 150,
        "max": 600,
        "status": "est",
        "application": "anxiety",
        "detail": "A faixa adulta se sobrepõe à da dor neuropática; individualizar por função renal."
      }
    ],
    "steps": [],
    "note": "As mesmas faixas podem atender a duas indicações; o gráfico não implica maior benefício em dose maior.",
    "warning": "Sedação, tontura, quedas, edema, risco respiratório com opioides; ajuste renal necessário.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 675–680",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula profissional brasileira Lyrica",
        "https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/bula_lyrica_profissional_1.pdf"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "675–680",
    "strength": "Ansiedade generalizada coexistente com dor neuropática pode favorecer sua consideração.",
    "tags": [
      "Dor neuropática"
    ],
    "riskTags": [
      "Opioides / depressores do SNC",
      "Sonolência diurna"
    ],
    "monitor": "Função renal, sedação, edema, marcha, risco respiratório com opioides.",
    "review": "Reavaliar os dois objetivos e tolerabilidade; retirada gradual quando pertinente.",
    "timing": "Reavaliar ansiedade, dor, função e tolerabilidade; necessidade de continuação deve ser revisada.",
    "interactions": "Opioides e depressores do SNC: risco respiratório e sedação; revisar função renal.",
    "cautions": [
      "Quedas / ortostase",
      "Insuficiência renal",
      "Opioides / depressores do SNC"
    ]
  },
  "modafinil": {
    "name": "Modafinila",
    "kind": "clinical",
    "formulation": "Promotor da vigília",
    "doses": [],
    "indications": [
      {
        "label": "Sonolência diurna excessiva na narcolepsia",
        "min": null,
        "max": null,
        "status": "est",
        "application": "hypersomnia",
        "detail": "Indicação brasileira específica; investigar apneia, medicamentos e outras causas antes de considerar tratamento.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Não extrapolar para fadiga inespecífica ou hipersonia de qualquer etiologia.",
    "warning": "Insônia, ansiedade, pressão arterial/frequência cardíaca, interações e reações cutâneas graves.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 537–542",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Anvisa · comunicação sobre Stavigile",
        "https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/cartas-aos-profissionais-de-saude/2019/stavigile-r-modafinila-esclarecontraindicacoes-do-uso-de-modafinila-durante-a-gravidez-ou-em-mulheres-com-potencial-para-engravidar-libbs-26-de-agosto-de-2019"
      ]
    ],
    "stahlPages": "537–542",
    "strength": "Vigília em narcolepsia diagnosticada; não assumir indicação para toda hipersonia.",
    "tags": [
      "Sonolência diurna"
    ],
    "riskTags": [
      "Insônia"
    ],
    "monitor": "Pressão/frequência cardíaca, sono, pele, interações.",
    "review": "Investigar apneia, depressão, medicamentos e privação de sono se sonolência persistir.",
    "timing": "Avaliar vigília, sono, PA/FC e causas subjacentes; não assumir benefício para fadiga inespecífica.",
    "interactions": "Interações metabólicas, incluindo CYP3A4/CYP2C19; revisar medicações e risco cardiovascular.",
    "cautions": [
      "Hipertensão",
      "Polifarmácia"
    ]
  },
  "sertraline": {
    "name": "Sertralina",
    "kind": "clinical",
    "formulation": "ISRS · antidepressivo",
    "doses": [],
    "indications": [
      {
        "label": "Depressão maior",
        "min": null,
        "max": null,
        "status": "est",
        "application": "depression",
        "detail": "Perfil serotoninérgico; não há limiar de nova ação clínica demonstrado.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Transtornos de ansiedade específicos",
        "min": null,
        "max": null,
        "status": "est",
        "application": "anxiety",
        "detail": "Confirmar síndrome e bula: indicações variam entre transtornos.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "O Stahl descreve efeitos adversos dependentes da dose, não um novo efeito terapêutico com limiar rígido.",
    "warning": "Náusea, diarreia, hiponatremia, sangramento, disfunção sexual e interação serotoninérgica.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 753–760",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "753–760",
    "strength": "Depressão e transtornos de ansiedade selecionados.",
    "tags": [],
    "riskTags": [],
    "monitor": "Sódio em risco, sintomas gastrointestinais, sangramento, sono e resposta.",
    "review": "Antes de switch, confirmar diagnóstico, adesão, tempo e dose tolerada.",
    "timing": "Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Outros serotoninérgicos, anticoagulantes/antiagregantes e fármacos associados à hiponatremia.",
    "cautions": [
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "lamotrigine": {
    "name": "Lamotrigina",
    "kind": "titration",
    "formulation": "Estabilizador do humor · anticonvulsivante",
    "doses": [],
    "indications": [
      {
        "label": "Manutenção do transtorno bipolar",
        "min": null,
        "max": null,
        "status": "est",
        "application": "maintenance",
        "detail": "Prevenção de episódios; não usar como tratamento rápido da mania aguda.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Depressão bipolar",
        "min": null,
        "max": null,
        "status": "lim",
        "application": "bipolar",
        "detail": "Papel em diretrizes; avaliar indicação local e necessidade de resposta rápida.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [
      [
        "Antes de iniciar",
        "Verificar uso de valproato, indutores enzimáticos, história de rash e função hepática/renal."
      ],
      [
        "Titulação gradual",
        "Usar o esquema específico da bula para as interações presentes. Não acelerar pelo slider."
      ],
      [
        "Manutenção e reavaliação",
        "Revisar resposta, tolerabilidade e necessidade de retitulação após interrupção."
      ]
    ],
    "note": "A segurança depende da velocidade da titulação e das interações, principalmente com valproato.",
    "warning": "Rash grave, síndrome de Stevens–Johnson; reinício após interrupção e mudança de interações exigem revisão do esquema.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 401–408",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Bula eletrônica Anvisa",
        "https://consultas.anvisa.gov.br/#/bulario/"
      ]
    ],
    "stahlPages": "401–408",
    "strength": "Prevenção de episódios do transtorno bipolar, particularmente quando o polo depressivo é relevante.",
    "tags": [],
    "riskTags": [],
    "monitor": "Rash, febre, lesões de mucosa, interações e adesão.",
    "review": "Não acelerar titulação por resposta lenta; reavaliar interrupção/reinício e valproato.",
    "timing": "Ritmo de acompanhamento depende de titulação, rash, associação e interrupções; não pressupor resposta imediata.",
    "interactions": "Valproato aumenta exposição; indutores enzimáticos podem reduzi-la. O esquema de titulação muda conforme associação.",
    "cautions": [
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "lithium": {
    "name": "Lítio",
    "kind": "serum",
    "formulation": "Estabilizador do humor · monitorização sérica",
    "doses": [
      0.2,
      0.3,
      0.4,
      0.5,
      0.6,
      0.7,
      0.8,
      0.9,
      1,
      1.2
    ],
    "indications": [
      {
        "label": "Manutenção bipolar · 60–79 anos",
        "min": 0.4,
        "max": 0.8,
        "status": "est",
        "application": "maintenance",
        "detail": "Consenso ISBD para manutenção em idosos; individualizar.",
        "rangeLabel": "0,4–0,8 mmol/L"
      },
      {
        "label": "Manutenção bipolar · ≥80 anos",
        "min": 0.4,
        "max": 0.7,
        "status": "est",
        "application": "maintenance",
        "detail": "Consenso ISBD; não é alvo para mania aguda.",
        "rangeLabel": "0,4–0,7 mmol/L"
      },
      {
        "label": "Mania bipolar",
        "min": null,
        "max": null,
        "status": "est",
        "application": "mania",
        "detail": "Tratamento sob monitorização; faixa de manutenção geriátrica não é alvo de mania aguda.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Eixo de litemia, não dose oral. A concentração deve ser interpretada no contexto do horário da coleta, estabilidade, idade e quadro clínico.",
    "warning": "Toxicidade pode ocorrer mesmo em concentrações aparentemente terapêuticas. Avaliar desidratação, função renal, tireoide, cálcio, interações (AINEs, diuréticos, IECA/BRA).",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 429–434",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "ISBD Older Age Bipolar Disorder · alvos de manutenção",
        "https://www.isbd.org/older-age-resources/"
      ]
    ],
    "stahlPages": "429–434",
    "strength": "Estabilização bipolar com monitorização; janela individual depende de idade e condições clínicas.",
    "tags": [],
    "riskTags": [],
    "monitor": "Litemia no tempo adequado, função renal, TSH, cálcio, eletrólitos e hidratação.",
    "review": "Antes de mudar dose, verificar coleta, estabilidade, interações e sintomas de neurotoxicidade.",
    "timing": "Repetir litemia após mudanças de dose/interações e conforme protocolo; interpretar tempo de coleta e estabilidade clínica.",
    "interactions": "AINEs, IECA/BRA e diuréticos podem elevar litemia. Desidratação e alteração renal também exigem revisão rápida.",
    "cautions": [
      "Insuficiência renal",
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "valproate": {
    "name": "Valproato",
    "kind": "clinical",
    "formulation": "Estabilizador do humor · anticonvulsivante",
    "doses": [],
    "indications": [
      {
        "label": "Mania bipolar",
        "min": null,
        "max": null,
        "status": "est",
        "application": "mania",
        "detail": "Monitorização individual, considerando albumina, exposição e tolerabilidade.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Manutenção bipolar",
        "min": null,
        "max": null,
        "status": "est",
        "application": "maintenance",
        "detail": "Reavaliar benefício e tolerabilidade.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Agitação na demência",
        "min": null,
        "max": null,
        "status": "avoid",
        "application": "bpsd",
        "detail": "Não recomendado de rotina; falta benefício consistente e risco de efeitos adversos.",
        "rangeLabel": "Não estabelecer dose para este uso"
      }
    ],
    "steps": [],
    "note": "Não converter dose em concentração sérica automaticamente. Albumina baixa pode alterar a fração livre.",
    "warning": "Sedação, tremor, trombocitopenia, hepatotoxicidade, hiperamonemia, interação com lamotrigina.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 861–868",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Recomendações para BPSD",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC11813557/"
      ]
    ],
    "stahlPages": "861–868",
    "strength": "Mania e manutenção bipolar; não é opção recomendada para tratar agitação em demência.",
    "tags": [],
    "riskTags": [
      "Sonolência diurna"
    ],
    "monitor": "Hemograma/plaquetas, fígado, tremor, marcha e sinais de hiperamonemia.",
    "review": "Reavaliar sedação, albumina e interações; não usar como substituto de antipsicótico para BPSD.",
    "timing": "Monitorar sinais de toxicidade e exames conforme fase do tratamento.",
    "interactions": "Eleva exposição à lamotrigina; revisar interações, albumina e risco hemorrágico.",
    "cautions": [
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  },
  "donepezil": {
    "name": "Donepezila",
    "kind": "titration",
    "formulation": "Inibidor da acetilcolinesterase",
    "doses": [],
    "indications": [
      {
        "label": "Doença de Alzheimer",
        "min": null,
        "max": null,
        "status": "est",
        "application": "cognitive",
        "detail": "Avaliar estágio, tratamentos prévios, tolerabilidade e critérios do PCDT vigente.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [
      [
        "Antes de iniciar",
        "Avaliar pulso, síncope, peso, apetite, medicamentos bradicardizantes e estágio clínico."
      ],
      [
        "Início e tolerabilidade",
        "Usar apresentação e esquema do PCDT/bula; avaliar efeitos gastrointestinais e sono."
      ],
      [
        "Reavaliação",
        "Cognição, funcionalidade, comportamento, peso e benefício percebido."
      ]
    ],
    "note": "Titulação e tolerabilidade são mais relevantes que uma mudança de mecanismo. O PCDT foi atualizado em 2025.",
    "warning": "Bradicardia, síncope, efeitos gastrointestinais, perda de peso e distúrbios do sono.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 257–262",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "PCDT Alzheimer 2025",
        "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-da-doenca-de-alzheimer"
      ]
    ],
    "stahlPages": "257–262",
    "strength": "Tratamento sintomático cognitivo no Alzheimer; avaliar objetivos funcionais.",
    "tags": [],
    "riskTags": [
      "Bradicardia / síncope"
    ],
    "monitor": "Pulso, peso, síncope, tolerabilidade gastrointestinal, função e cognição.",
    "review": "Avaliar benefício e tolerabilidade longitudinalmente; não presumir resposta pela dose.",
    "timing": "Reavaliar tolerabilidade após início ou alteração; medir benefício funcional e cognitivo longitudinalmente.",
    "interactions": "Betabloqueadores e outros bradicardizantes; anticolinérgicos podem antagonizar benefício.",
    "cautions": [
      "Bradicardia / síncope",
      "Quedas / ortostase"
    ]
  },
  "rivastigmine": {
    "name": "Rivastigmina",
    "kind": "formulation",
    "formulation": "Inibidor da acetilcolinesterase · oral ou transdérmica",
    "doses": [],
    "indications": [
      {
        "label": "Doença de Alzheimer",
        "min": null,
        "max": null,
        "status": "est",
        "application": "cognitive",
        "detail": "Avaliar estágio e adequação de tratamento; observar via e formulação.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Demência associada à doença de Parkinson",
        "min": null,
        "max": null,
        "status": "est",
        "application": "parkinsonDementia",
        "detail": "Considerar indicação da formulação e critérios locais.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [
      [
        "Via oral",
        "Avaliar tolerabilidade gastrointestinal, adesão a tomadas e administração com refeições conforme bula."
      ],
      [
        "Adesivo transdérmico",
        "Confirmar taxa de liberação em mg/24 h; aplicar um único adesivo, retirar o anterior e alternar o local."
      ],
      [
        "Troca de via",
        "Empregar esquema específico da bula; não converter diretamente mg por mg."
      ]
    ],
    "note": "Doses oral e transdérmica têm unidades e exposição diferentes, não comparar por miligramas.",
    "warning": "Bradicardia, perda ponderal, sintomas gastrointestinais, irritação cutânea, erros de administração do adesivo.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 725–730",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "PCDT Alzheimer 2025",
        "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-da-doenca-de-alzheimer"
      ]
    ],
    "stahlPages": "725–730",
    "strength": "Via transdérmica pode ajudar quando a administração oral ou tolerabilidade gastrointestinal é problemática.",
    "tags": [
      "Disfagia"
    ],
    "riskTags": [
      "Bradicardia / síncope"
    ],
    "monitor": "Peso, pulso, adesão e pele; verificar remoção do adesivo anterior.",
    "review": "Revisar técnica, formulação, adesão e esquema de troca.",
    "timing": "Reavaliar tolerabilidade e técnica de uso antes de mudar apresentação; medir benefício longitudinalmente.",
    "interactions": "Bradicardizantes e anticolinérgicos; não duplicar adesivos ou outras formulações.",
    "cautions": [
      "Bradicardia / síncope",
      "Quedas / ortostase"
    ]
  },
  "galantamine": {
    "name": "Galantamina",
    "kind": "clinical",
    "formulation": "Inibidor da acetilcolinesterase",
    "doses": [],
    "indications": [
      {
        "label": "Doença de Alzheimer",
        "min": null,
        "max": null,
        "status": "est",
        "application": "cognitive",
        "detail": "Considerar estágio, formulação, função renal/hepática e critérios do PCDT.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Faixa terapêutica não demonstra nova ação clínica com a dose.",
    "warning": "Náuseas, vômitos, perda de peso, bradicardia, síncope; restrições de função renal e hepática.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 351–356",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "PCDT Alzheimer 2025",
        "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-da-doenca-de-alzheimer"
      ]
    ],
    "stahlPages": "351–356",
    "strength": "Tratamento sintomático no Alzheimer conforme estágio e tolerabilidade.",
    "tags": [],
    "riskTags": [
      "Bradicardia / síncope"
    ],
    "monitor": "Funções renal/hepática, pulso, peso e sintomas gastrointestinais.",
    "review": "Reavaliar benefício funcional e efeitos; considerar alternativas conforme PCDT.",
    "timing": "Reavaliar tolerabilidade e benefício funcional/cognitivo longitudinalmente.",
    "interactions": "Bradicardizantes, anticolinérgicos e inibidores metabólicos; revisar função renal/hepática.",
    "cautions": [
      "Bradicardia / síncope",
      "Insuficiência renal",
      "Quedas / ortostase"
    ]
  },
  "memantine": {
    "name": "Memantina",
    "kind": "clinical",
    "formulation": "Antagonista do receptor NMDA",
    "doses": [],
    "indications": [
      {
        "label": "Doença de Alzheimer moderada a grave",
        "min": null,
        "max": null,
        "status": "est",
        "application": "cognitive",
        "detail": "Estágio, associação e critérios do PCDT vigente devem orientar escolha; não extrapolar para CCL.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Titulação e ajuste renal, sem um limiar de novo efeito farmacológico.",
    "warning": "Tontura, constipação, confusão e ajuste na insuficiência renal grave.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 489–492",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "PCDT Alzheimer 2025",
        "https://www.gov.br/conitec/pt-br/midias/protocolos/pcdt-da-doenca-de-alzheimer"
      ]
    ],
    "stahlPages": "489–492",
    "strength": "Tratamento sintomático no Alzheimer moderado a grave conforme protocolo.",
    "tags": [],
    "riskTags": [],
    "monitor": "Função renal, tonturas, constipação e funcionamento diário.",
    "review": "Reavaliar estágio, associação, adesão e tolerabilidade.",
    "timing": "Reavaliar função renal, tolerabilidade, estágio e benefício funcional longitudinalmente.",
    "interactions": "Outros antagonistas NMDA e medicamentos/condições que alteram eliminação renal; associação com anticolinesterásico depende de estágio e PCDT.",
    "cautions": [
      "Insuficiência renal",
      "Quedas / ortostase"
    ]
  },
  "methylphenidate": {
    "name": "Metilfenidato",
    "kind": "clinical",
    "formulation": "Psicoestimulante",
    "doses": [],
    "indications": [
      {
        "label": "Apatia na doença de Alzheimer",
        "min": null,
        "max": null,
        "status": "lim",
        "application": "apathy",
        "detail": "ADMET 2 estudou 10 mg duas vezes ao dia; uso off-label selecionado, não tratar apatia sem avaliar causas.",
        "rangeLabel": "20 mg/dia no ensaio, não alvo geriátrico"
      }
    ],
    "steps": [],
    "note": "Perfil de ativação; evidência de apatia em população selecionada, não extrapolar para fadiga ou agitação.",
    "warning": "Pressão arterial, frequência cardíaca, perda de apetite/peso, insônia, agitação, interações; avaliar risco cardiovascular.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 503–510",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "ADMET 2 · ensaio randomizado",
        "https://pubmed.ncbi.nlm.nih.gov/34570180/"
      ]
    ],
    "stahlPages": "503–510",
    "strength": "Evidência específica em apatia no Alzheimer pelo ADMET 2; uso off-label selecionado.",
    "tags": [
      "Apatia"
    ],
    "riskTags": [
      "Baixo apetite",
      "Insônia"
    ],
    "monitor": "Pressão/pulso, peso/apetite, sono, ansiedade, agitação e risco cardiovascular.",
    "review": "Diferenciar apatia de depressão, sedação e delirium; reavaliar benefício funcional.",
    "timing": "ADMET 2 avaliou apatia ao longo de seis meses; monitorar PA/FC, apetite e sono desde o início.",
    "interactions": "Outros estimulantes, medicamentos que aumentam PA/FC e IMAO. Avaliar risco cardiovascular.",
    "cautions": [
      "Hipertensão",
      "Polifarmácia"
    ]
  },
  "duloxetine": {
    "name": "Duloxetina",
    "kind": "clinical",
    "formulation": "IRSN · antidepressivo",
    "doses": [],
    "indications": [
      {
        "label": "Depressão maior",
        "min": null,
        "max": null,
        "status": "est",
        "application": "depression",
        "detail": "Ação dual serotoninérgica/noradrenérgica.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Ansiedade generalizada",
        "min": null,
        "max": null,
        "status": "est",
        "application": "anxiety",
        "detail": "Considerar tolerabilidade e indicação da bula brasileira.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Dor neuropática",
        "min": null,
        "max": null,
        "status": "est",
        "application": "pain",
        "detail": "Evidência para neuropatia diabética; não extrapolar indistintamente para toda dor.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Faixas de depressão e dor se sobrepõem; evitar inventar transição por dose.",
    "warning": "Náuseas, pressão arterial, hiponatremia, sangramento e restrições renais/hepáticas.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 277–282",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "277–282",
    "strength": "Depressão com dor neuropática concomitante pode favorecer sua consideração.",
    "tags": [
      "Dor neuropática"
    ],
    "riskTags": [],
    "monitor": "Função renal/hepática, pressão arterial, sódio, dor e tolerabilidade.",
    "review": "Medir sintomas depressivos e dor separadamente antes de suportar aumento de dose.",
    "timing": "Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Outros serotoninérgicos, anticoagulantes/antiagregantes, interações metabólicas; não combinar automaticamente com outro IRSN.",
    "cautions": [
      "Insuficiência renal",
      "Hipertensão",
      "Polifarmácia"
    ]
  },
  "brexpiprazole": {
    "name": "Brexpiprazol",
    "kind": "clinical",
    "formulation": "Antipsicótico atípico · agonismo parcial",
    "doses": [],
    "indications": [
      {
        "label": "Potencialização antidepressiva",
        "min": null,
        "max": null,
        "status": "est",
        "application": "resistant",
        "detail": "Registro brasileiro como adjuvante no TDM em adultos; não monoterapia.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Faixas se sobrepõem entre indicações internacionais; não confirmado registro brasileiro para agitação na doença de Alzheimer.",
    "warning": "Acatisia, efeitos metabólicos, ortostase; risco de AVC/mortalidade em demência.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 105–112",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "Anvisa · registro Rexulti",
        "https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/rexulti-brexpiprazole-novo-registro"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ]
    ],
    "stahlPages": "105–112",
    "strength": "Potencialização antidepressiva registrada no Brasil; não pressupor indicação de BPSD.",
    "tags": [],
    "riskTags": [
      "Obesidade / risco metabólico"
    ],
    "monitor": "Acatisia, peso/metabolismo, ortostase e sintomas motores.",
    "review": "Reavaliar antidepressivo de base e necessidade de antipsicótico.",
    "timing": "Reavaliar acatisia e tolerabilidade precocemente, e benefício da potencialização ao longo do ensaio.",
    "interactions": "CYP2D6/CYP3A4; em potencialização, revisar antidepressivo de base e sedação/ortostase.",
    "cautions": [
      "Quedas / ortostase",
      "Parkinsonismo / corpos de Lewy",
      "Polifarmácia",
      "Obesidade / risco metabólico"
    ]
  },
  "escitalopram": {
    "name": "Escitalopram",
    "kind": "clinical",
    "formulation": "ISRS · antidepressivo",
    "doses": [],
    "indications": [
      {
        "label": "Depressão maior",
        "min": null,
        "max": null,
        "status": "est",
        "application": "depression",
        "detail": "Perfil serotoninérgico.",
        "rangeLabel": "Consultar formulação e indicação"
      },
      {
        "label": "Transtornos de ansiedade",
        "min": null,
        "max": null,
        "status": "est",
        "application": "anxiety",
        "detail": "Confirmar indicação do transtorno e formulação.",
        "rangeLabel": "Consultar formulação e indicação"
      }
    ],
    "steps": [],
    "note": "Não existe limiar validado de um novo efeito clínico; individualizar dose por tolerabilidade.",
    "warning": "Hiponatremia, sangramento, QT, disfunção sexual e interações; limites geriátricos dependem da bula.",
    "references": [
      [
        "Stahl · 8ª edição (2024), pp. 283–288",
        "https://doi.org/10.1017/9781009464772"
      ],
      [
        "AGS Beers 2023",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC12478568/"
      ],
      [
        "NICE NG222 · acompanhamento de depressão",
        "https://www.nice.org.uk/guidance/ng222/chapter/recommendations"
      ],
      [
        "Revisão geriátrica · otimização da depressão",
        "https://pmc.ncbi.nlm.nih.gov/articles/PMC10657532/"
      ]
    ],
    "stahlPages": "283–288",
    "strength": "Depressão e transtornos de ansiedade; perfil serotoninérgico.",
    "tags": [],
    "riskTags": [],
    "monitor": "QT quando indicado, sódio, sangramento, sono e resposta.",
    "review": "Reavaliar dose específica para idosos, tolerabilidade e duração do ensaio.",
    "timing": "Na depressão, revisão clínica em 2–4 semanas (NICE); resposta frequentemente se desenvolve ao longo de várias semanas, podendo ser mais lenta no idoso. Reavaliar antes se houver risco ou efeitos adversos.",
    "interactions": "Fármacos que prolongam QT, serotoninérgicos e anticoagulantes/antiagregantes.",
    "cautions": [
      "QT prolongado",
      "Polifarmácia",
      "Quedas / ortostase"
    ]
  }
};
