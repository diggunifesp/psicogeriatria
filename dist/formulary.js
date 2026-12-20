Object.assign(sources, {
  maudsley:['Maudsley, 15ª ed. · trocas pp. 207–210 e 366–371, hiponatremia pp. 416–419, BPSD pp. 667–674, prescrição em idosos cap. 6'],
  hazzard:['Hazzard, 8ª ed. · caps. 60, 65 e 66 · BPSD, depressão e outros transtornos psiquiátricos'],
  dsm:['DSM-5 · Transtorno bipolar II, pp. 132–139 · avaliação diagnóstica e diferenciação de hipomania e mania'],
  spsSSRI:['NHS SPS · Troca a partir de ISRS','https://sps.nhs.uk/articles/ssris-to-other-antidepressants-switching-in-adults/'],
  spsSNRI:['NHS SPS · Troca a partir de IRSN','https://sps.nhs.uk/articles/snris-to-other-antidepressants-switching-in-adults/'],
  spsMirt:['NHS SPS · Troca a partir de mirtazapina','https://sps.nhs.uk/articles/mirtazapine-to-other-antidepressants-switching-in-adults/'],
  spsTCA:['NHS SPS · Troca a partir de tricíclicos','https://sps.nhs.uk/articles/tricyclics-to-other-antidepressants-switching-in-adults/'],
  spsTraz:['NHS SPS · Troca a partir de trazodona','https://sps.nhs.uk/articles/trazodone-to-other-antidepressants-switching-in-adults/'],
  spsMAOI:['NHS SPS · Troca a partir de IMAO','https://sps.nhs.uk/articles/maoi-to-other-antidepressants-switching-in-adults/'],
  spsVortioxetine:['NHS SPS · Troca a partir de vortioxetina','https://sps.nhs.uk/articles/vortioxetine-to-other-antidepressants-switching-in-adults/'],
  vaSwitch:['Veterans Affairs · Trocas de antidepressivos','https://www.pbm.va.gov/PBM/AcademicDetailingService/Documents/508/IB10-1494DEP-ProviderDepressioninPrimaryCareQRG_508Ready.pdf'],
  doseDesvenlafaxine:['Pfizer · Bula profissional Pristiq','https://www.pfizer.com.br/bulas/pristiq'],
  doseVenlafaxine:['Viatris · Bula profissional Efexor XR','https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/efexor-xr_bula_profissional.pdf'],
  doseBupropionXL:['GSK · Bula profissional Wellbutrin XL','https://br.gsk.com/media/m42jfmk2/wellbutrin-xl.pdf'],
  doseBupropionFDA:['FDA · Bula Wellbutrin XL','https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/021515s046lbl.pdf'],
  doseTrazodoneUS:['DailyMed · Bula trazodona','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9265f4f6-df24-4495-9dbf-e3fcfa4c864d'],
  doseAgomelatine:['Servier · Bula profissional Valdoxan','https://servier.com.br/wp-content/uploads/sites/42/2025/09/bula_profissional_VALDOXAN.pdf'],
  doseRemeron:['Organon · Bula profissional Remeron Soltab','https://www.organon.com/brazil/wp-content/uploads/sites/33/2023/06/remeron_soltab_bula_profissional.pdf'],
  doseParnate:['GSK · Bula profissional Parnate','https://br.gsk.com/media/vzrcazds/parnate.pdf'],
  spsMonitor:['NHS SPS · Monitorização durante trocas','https://sps.nhs.uk/articles/monitoring-a-person-during-and-after-antidepressant-switching/'],
  psyNetAd:['Psychiatrienet · Tabela de antidepressivos','https://www.psychiatrienet.nl/switchtabel/show?id=SwitchAntidepressants'],
  psyNetAP:['Psychiatrienet · Tabela de trocas de antipsicóticos','https://www.psychiatrienet.nl/switchtabel/show?id=SwitchAntipsychotics'],
  psyNetMood:['Psychiatrienet · Combinações de estabilizadores do humor','https://www.psychiatrienet.nl/switchtabel/show?id=CombiningMoodstabilizers'],
  psyNetAdGeneral:['Psychiatrienet · Considerações gerais sobre antidepressivos','https://www.psychiatrienet.nl/switchdetail/general-considerations-concerning-switching-antidepressants'],
  psyNetAPGeneral:['Psychiatrienet · Considerações gerais sobre antipsicóticos','https://www.psychiatrienet.nl/switchdetail/general-considerations-concerning-switching-antipsychotics'],
  psyNetMoodGeneral:['Psychiatrienet · Considerações gerais sobre combinações','https://www.psychiatrienet.nl/switchdetail/general-considerations-concerning-combining-mood-stabilizers'],
  apswitch:['Australian Prescriber · Troca de antipsicóticos','https://australianprescriber.tg.org.au/articles/antipsychotic-switching-tool.html'],
  deprescribeAP:['Bjerre et al. · Desprescrição de antipsicóticos em BPSD','https://pubmed.ncbi.nlm.nih.gov/29358245/'],
  deprescribeZ:['Pottie et al. · Desprescrição de hipnóticos agonistas BZD','https://pmc.ncbi.nlm.nih.gov/articles/PMC5951648/'],
  asam:['ASAM · Desprescrição de benzodiazepínicos, 2025','https://pubmed.ncbi.nlm.nih.gov/40526204/'],
  siadh:['Association of Medicine and Psychiatry · Hiponatremia e SIADH','https://pmc.ncbi.nlm.nih.gov/articles/PMC10911096/'],
  optimum:['OPTIMUM · Depressão resistente em idosos','https://doi.org/10.1056/NEJMoa2204462'],
  niceBip:['NICE CG185 · Transtorno bipolar','https://www.nice.org.uk/guidance/cg185/chapter/recommendations'],
  doseLamotrigineBrazil:['GSK · Bula profissional Lamictal','https://br.gsk.com/media/od0j15hy/lamictal.pdf'],
  doseDepakoteBrazil:['Abbott · Bula profissional Depakote','https://www.abbottbrasil.com.br/content/dam/corp/abbott/pt-br/documents/pdfs/nossas-bulas/D/BU-31-Depakote-DR-Bula-Profissional-FINAL.pdf'],
  pcdtCloz:['Ministério da Saúde · PCDT de esquizofrenia','https://www.gov.br/saude/pt-br/assuntos/pcdt/e/esquizofrenia/view'],
  clozSC:['SES-SC · Fluxo de hemograma na clozapina','https://saude.sc.gov.br/index.php/pt/legislacao/legislacao-geral/portarias/resumo-esquizofrenia/download'],
  bula:['Anvisa · Bulário eletrônico','https://www.gov.br/anvisa/pt-br/sistemas/bulario-eletronico'],
  brexBr:['Rexulti · Bula profissional brasileira consultada','https://pill-dev-site-pro-bula-pro.s3.us-east-2.amazonaws.com/5702150152169.pdf'],
  brexUs:['FDA · Brexpiprazol para agitação no Alzheimer','https://www.fda.gov/news-events/press-announcements/fda-approves-first-drug-treat-agitation-symptoms-associated-dementia-due-alzheimers-disease'],
  spravato:['Anvisa · Registro de escetamina intranasal','https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/spravato-r-cloridrato-de-escetamina-novo-registo'],
  ketBr:['CFM · Parecer 20/2024, cetamina e escetamina','https://sistemas.cfm.org.br/normas/visualizar/pareceres/BR/2024/20'],
  controlsBr:['Anvisa · Substâncias sob controle especial','https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/controlados/lista-substancias'],
});
sources.bipolar[1]='https://pmc.ncbi.nlm.nih.gov/articles/PMC11058959/';

const categories = {
  ssri:'ISRS', snri:'IRSN', tca:'Antidepressivo tricíclico', maoi:'IMAO irreversível', atypical:'Outros antidepressivos',
  ap2:'Antipsicótico de segunda geração', ap1:'Antipsicótico de primeira geração', mood:'Estabilizador do humor',
  benzo:'Benzodiazepínico', z:'Hipnótico · droga Z', sleep:'Outros agentes do sono', nmda:'Antagonista NMDA · tratamento especializado',
  gaba:'Gabapentinoide', anx:'Ansiolítico serotoninérgico',
};

const additions = {
  fluvoxamine:['Fluvoxamina','ssri','Tem papel no TOC. Em depressão, a carga de interações pesa na escolha geriátrica.','Náusea, sonolência, disfunção sexual, sangramento e SIADH. Inibe CYP1A2 e CYP2C19.','Revisar clozapina, duloxetina, tizanidina e outros substratos enzimáticos.',['dep','beers','spsSSRI'],[0,1,0,0,0,1,0,0]],
  paroxetine:['Paroxetina','ssri','Tem ação antidepressiva e ansiolítica. Em idosos, geralmente prefira alternativas pela carga anticolinérgica.','Sedação, constipação, ortostase, SIADH, retirada e inibição de CYP2D6.','Cognição, trânsito intestinal, pressão em pé, interações e sintomas de retirada.',['beers','dep','spsSSRI'],[0,2,1,0,2,1,3,0]],
  venlafaxine:['Venlafaxina','snri','Depressão e alguns transtornos de ansiedade. Evidência em depressão bipolar II não mista em casos selecionados.','Náusea, aumento de PA, sudorese, SIADH e sintomas de retirada.','PA e pulso, função renal, sódio conforme risco, adesão e rebote após doses omitidas.',['dep','bipolar','spsSNRI','siadh'],[1,0,0,1,1,1,0,0]],
  desvenlafaxine:['Desvenlafaxina','snri','Opção para depressão. Considere doença renal e risco de retirada.','Náusea, sudorese, disfunção sexual, elevação de PA e SIADH.','PA, função renal, sódio conforme risco e retirada.',['canmat','siadh'],[1,0,0,0,1,0,0,0]],
  vortioxetine:['Vortioxetina','atypical','Opção para depressão unipolar, incluindo queixas cognitivas associadas ao episódio.','Náusea, tontura e possível SIADH. Inibidores fortes de CYP2D6 podem elevar a exposição.','Sintomas gastrointestinais, interações, sangramento e sódio conforme risco.',['canmat','dep','siadh','spsSSRI']],
  agomelatine:['Agomelatina','atypical','Antidepressivo com ação melatoninérgica. A possibilidade de monitorar o fígado condiciona o uso.','Elevação de transaminases e lesão hepática. Evitar em doença hepática. Fluvoxamina e ciprofloxacino são interações importantes.','ALT/AST antes, por volta de 3, 6, 12 e 24 semanas e conforme bula após aumento de dose.',['canmat','bula','maudsley']],
  vilazodone:['Vilazodona','atypical','Antidepressivo serotoninérgico para depressão unipolar, com experiência geriátrica mais limitada.','Diarreia, náusea, insônia, sangramento e possível SIADH.','Ingestão com alimento conforme bula, tolerância GI, interações CYP3A, sódio conforme risco.',['canmat','maudsley','bula']],
  amitriptyline:['Amitriptilina','tca','Pode ter papel em dor neuropática. Evite como escolha rotineira em pessoas idosas, sobretudo com demência ou quedas.','Carga anticolinérgica alta, sedação, constipação, retenção urinária, ortostase e toxicidade cardíaca.','ECG conforme cardiopatia/risco, PA em pé, cognição, marcha, intestino e micção.',['pain','beers','spsTCA'],[0,3,2,3,3,2,3,0]],
  nortriptyline:['Nortriptilina','tca','Alternativa especializada em depressão resistente. Mantém carga anticolinérgica clinicamente relevante.','Ortostase, constipação, confusão, retenção urinária e alterações de condução cardíaca.','Rever ECG, PA, cognição, anticolinérgicos e nível sérico quando indicado.',['optimum','beers','spsTCA'],[0,1,1,2,2,2,2,0]],
  imipramine:['Imipramina','tca','Antidepressivo com carga anticolinérgica importante. Geralmente preterido em idosos.','Ortostase, sedação, delirium, constipação, retenção urinária e alterações de condução.','ECG conforme risco, ortostase, cognição, trânsito intestinal e micção.',['beers','spsTCA'],[0,2,1,0,3,2,3,0]],
  clomipramine:['Clomipramina','tca','Tem papel no TOC resistente em avaliação especializada. Trocas com serotoninérgicos exigem estratégia específica.','Síndrome serotoninérgica em sobreposição de risco, convulsão, efeitos anticolinérgicos, ortostase e QT.','ECG, PA em pé, sódio conforme risco, carga anticolinérgica e interações.',['beers','spsTCA','spsSSRI'],[0,2,1,0,2,2,3,0]],
  tranylcypromine:['Tranilcipromina','maoi','Alternativa especializada em depressão resistente. Exige plano de interações, restrições alimentares e washout específico.','Crise hipertensiva, hipotensão postural e toxicidade serotoninérgica.','Pressão, lista completa de medicamentos e suplementos, adesão às orientações e intervalo de troca.',['canmat','spsMAOI','maudsley']],
  buspirone:['Buspirona','anx','Opção em ansiedade generalizada persistente em casos selecionados. Início gradual do efeito.','Tontura, náusea e interações CYP3A4. Risco serotoninérgico com outras drogas.','Quedas, resposta ao longo de semanas, função renal/hepática quando pertinente e interações.',['anxiety','bula']],
  pregabalin:['Pregabalina','gaba','Opção para dor neuropática e ansiedade generalizada em indicações selecionadas.','Sonolência, tontura, edema e risco respiratório com depressores do SNC.','TFGe para ajuste, marcha, edema, sedação e associação com opioides.',['pain','anxiety','beers']],
  gabapentin:['Gabapentina','gaba','Opção em dor neuropática ou epilepsia conforme indicação. Evidência insuficiente para uso rotineiro em BPSD.','Sonolência, ataxia, edema e risco respiratório em combinação com depressores do SNC.','TFGe para ajuste, marcha, sedação, edema e revisão de opioides.',['pain','beers','bpsd']],
  brexpiprazole:['Brexpiprazol','ap2','Na bula brasileira consultada, consta como adjuvante na depressão maior e no tratamento da esquizofrenia. A agitação no Alzheimer tem aprovação nos EUA e é off-label segundo a bula brasileira consultada.','Acatisia, sonolência, ganho de peso e ortostase. Em demência, discutir AVC e mortalidade.','Marcha, PA em pé, acatisia, benefício no alvo, glicemia/lipídios e interações CYP2D6/3A4.',['bpsd','brexUs','brexBr','beers'],[0,1,2,0,1,0,0,1]],
  olanzapine:['Olanzapina','ap2','Opção em mania bipolar em cenários selecionados e em estratégias especializadas para depressão psicótica.','Sedação, aumento de apetite/peso, dislipidemia, hiperglicemia e efeitos anticolinérgicos.','Peso, cintura, PA, glicemia/HbA1c, lipídios, constipação e vigilância diurna.',['bipolar','niceBip','beers'],[0,3,3,0,2,1,2,1]],
  haloperidol:['Haloperidol','ap1','Papel limitado em quadros graves selecionados sob avaliação clínica. Evitar em Lewy e Parkinson.','Parkinsonismo, acatisia, distonia, QT, síndrome neuroléptica maligna e risco cerebrovascular em demência.','ECG e eletrólitos conforme risco, sintomas extrapiramidais, sedação, marcha e alvo clínico.',['nice','bpsd','beers'],[0,1,0,0,1,3,0,3]],
  lurasidone:['Lurasidona','ap2','Opção para depressão bipolar I, em monoterapia ou com lítio/valproato em indicações estabelecidas.','Acatisia, náusea, sintomas motores, sonolência e interações CYP3A4.','Revisar função renal/hepática, uso com alimento conforme bula, acatisia e interações.',['bipolar','niceBip','bula'],[0,1,0,0,1,0,0,2]],
  ziprasidone:['Ziprasidona','ap2','Opção em mania bipolar selecionada. O risco de QT limita uso na geriatria.','Prolongamento do QT, sintomas extrapiramidais, tontura e ortostase.','ECG, potássio, magnésio, interações e uso com alimento conforme bula.',['bipolar','niceBip','beers'],[0,1,0,0,1,3,0,2]],
  paliperidone:['Paliperidona','ap2','Antipsicótico usado principalmente em transtornos psicóticos. Formulações orais e de depósito exigem planejamento distinto.','Hiperprolactinemia, sintomas motores, ortostase e QT.','TFGe, sintomas extrapiramidais, pressão, prolactina conforme protocolo e avaliação metabólica.',['beers','niceBip','bula']],
  carbamazepine:['Carbamazepina','mood','Alternativa especializada para mania em casos selecionados. Forte potencial de interação.','Hiponatremia, rash grave, tontura, citopenias, hepatotoxicidade e indução enzimática.','Hemograma, sódio, função hepática, nível sérico quando indicado e interações.',['bipolar','beers','siadh']],
  oxcarbazepine:['Oxcarbazepina','mood','Anticonvulsivante. Evidência insuficiente para substituir estabilizadores de primeira linha no transtorno bipolar.','Hiponatremia, tontura, ataxia e rash.','Sódio, função renal, marcha e revisão de alergia a anticonvulsivantes.',['bipolar','siadh','bula']],
  clonazepam:['Clonazepam','benzo','Pode ser discutido em transtorno comportamental do sono REM confirmado ou outras indicações específicas. Risco alto em idosos frágeis.','Sedação, dependência, queda, delirium e risco respiratório com opioides.','Marcha, cognição, respiração/apneia, frequência real de uso e sintomas de retirada.',['rem','beers','asam']],
  diazepam:['Diazepam','benzo','Uso em indicações específicas como abstinência alcoólica monitorada. A meia-vida longa e metabólitos pesam em idosos.','Acúmulo, sedação, quedas, delirium, depressão respiratória e dependência.','Rever fígado, respiração, vigilância, marcha e uso concomitante de álcool ou opioides.',['beers','asam']],
  lorazepam:['Lorazepam','benzo','Uso especializado em situações como catatonia. Geralmente evite para ansiedade ou insônia crônica em idosos.','Sedação, delirium, amnésia, quedas, dependência e depressão respiratória.','Consciência, respiração, marcha, frequência de uso e plano de retirada.',['beers','asam','maudsley']],
  alprazolam:['Alprazolam','benzo','Benzodiazepínico para indicações ansiosas específicas. Geralmente evite uso continuado em idosos.','Rebote entre tomadas, abstinência, sedação, quedas, delirium e dependência.','Frequência de uso, sintomas entre tomadas, interações CYP3A4, respiração e retirada.',['anxiety','beers','asam']],
  bromazepam:['Bromazepam','benzo','Ansiolítico benzodiazepínico. Em idosos, reavalie usos continuados e priorize alternativas conforme indicação.','Sonolência, quedas, delirium, dependência e risco respiratório.','Cognição, marcha, uso com outros sedativos e plano de retirada.',['anxiety','beers','asam']],
  zolpidem:['Zolpidem','z','Hipnótico disponível no Brasil. Os critérios de Beers orientam evitar em idosos.','Quedas, delirium, amnésia, dependência e comportamentos complexos durante o sono.','Marcha, vigilância diurna, parassonias, álcool/opioides e uso habitual.',['insomnia','beers','deprescribeZ','controlsBr']],
  zopiclone:['Zopiclona','z','Hipnótico disponível no Brasil. Pondere a carga de quedas e sedativos na geriatria.','Disgeusia, sonolência residual, quedas, delirium, dependência e alterações comportamentais do sono.','Vigilância diurna, quedas, respiração, outros sedativos e retirada.',['insomnia','beers','deprescribeZ','controlsBr']],
  eszopiclone:['Eszopiclona','z','Hipnótico relacionado à zopiclona. Evite uso rotineiro em idosos conforme Beers.','Disgeusia, sedação residual, delirium, quedas e comportamentos complexos durante o sono.','Marcha, cognição, respiração/apneia, sedativos e consumo habitual.',['insomnia','beers','deprescribeZ','controlsBr']],
  chlorpromazine:['Clorpromazina','ap1','Antipsicótico fenotiazínico. Na geriatria, a carga sedativa e anticolinérgica limita seu papel.', 'Ortostase, sedação, constipação, retenção urinária e alterações de QT.', 'PA em pé, marcha, cognição, trânsito intestinal, ECG conforme risco e sintomas motores.',['beers','niceBip','maudsley']],
  levomepromazine:['Levomepromazina','ap1','Antipsicótico fenotiazínico muito sedativo. Usos especializados, inclusive em cuidados paliativos, dependem da indicação.','Ortostase, sedação, constipação, retenção urinária e QT.','Nível de consciência, PA, respiração, trânsito intestinal e interações.',['beers','maudsley','bula']],
  sulpiride:['Sulpirida','ap1','Antipsicótico benzamídico para usos selecionados. Sem papel rotineiro em depressão geriátrica ou BPSD.','Hiperprolactinemia, parkinsonismo e prolongamento do QT.','TFGe, ECG conforme risco, sintomas motores e prolactina conforme sintomas ou protocolo.',['maudsley','beers','bula']],
  amisulpride:['Amissulprida','ap2','Antipsicótico benzamídico de uso especializado. Em idosos, função renal e QT condicionam a escolha.','Hiperprolactinemia, sintomas motores e prolongamento do QT.','Função renal, ECG e eletrólitos conforme risco, sintomas motores e prolactina.',['maudsley','beers','bula']],
  midazolam:['Midazolam','benzo','Benzodiazepínico de curta duração para indicações procedimentais ou agudas selecionadas. Evite uso crônico para insônia em idosos.','Amnésia, sedação, delirium, quedas e depressão respiratória. Interações CYP3A.','Vigilância e respiração, sedativos concomitantes e necessidade de ambiente monitorado.',['beers','asam','bula']],
  flurazepam:['Flurazepam','benzo','Hipnótico benzodiazepínico com metabólitos de longa duração. Evitar uso rotineiro em idosos.','Acúmulo, sedação residual, quedas, delirium, dependência e depressão respiratória.','Vigília, marcha, cognição, associação de sedativos e sintomas de retirada.',['beers','asam','bula']],
  clobazam:['Clobazam','benzo','Benzodiazepínico com papel em epilepsias específicas. A retirada deve levar em conta a indicação anticonvulsivante.','Sonolência, ataxia, risco respiratório, dependência e interação com inibidores de CYP2C19.','Controle de crises, vigilância, marcha e coordenação com a equipe antes de ajustar ou retirar.',['beers','asam','bula']],
  ketamine:['Cetamina / escetamina injetável','nmda','A escetamina injetável comercializada no Brasil é anestésica. O uso antidepressivo da apresentação injetável é off-label e especializado. Nos estudos, diferencie cetamina racêmica, escetamina injetável e escetamina intranasal.','Elevação de PA, dissociação, sedação, náusea e potencial de uso problemático.','Monitorização de PA, pulso, consciência e respiração durante e após administração conforme protocolo do serviço.',['canmat','ketBr','bula','maudsley']],
  esketamine:['Escetamina intranasal','nmda','Spravato tem registro Anvisa para depressão resistente em combinação com antidepressivo oral, conforme indicação e protocolo.','Dissociação, sedação, elevação pressórica, náusea e potencial de uso problemático.','PA antes e cerca de 40 minutos após a aplicação, consciência e respiração. Observar por pelo menos 2 horas conforme bula/protocolo.',['spravato','canmat','bula']],
};

for (const [id,[name,category,uses,adverse,monitor,refs,profile=null]] of Object.entries(additions)) {
  drugs[id]={name,category,group:categories[category],uses,adverse,monitor,sources:refs,profile};
}
const existingCategories = {
  sertraline:'ssri', escitalopram:'ssri', fluoxetine:'ssri', citalopram:'ssri', duloxetine:'snri', bupropion:'atypical', mirtazapine:'atypical', trazodone:'atypical',
  aripiprazole:'ap2', clozapine:'ap2', quetiapine:'ap2', risperidone:'ap2', lithium:'mood', lamotrigine:'mood', valproate:'mood', lemborexant:'sleep', melatonin:'sleep',
};
for (const [id,category] of Object.entries(existingCategories)) drugs[id].category=category;
Object.assign(drugs.aripiprazole,{uses:'Potencialização na depressão geriátrica resistente em casos selecionados e alternativa off-label na agitação grave do Alzheimer. Também tem papel em mania bipolar I.',sources:['optimum','bipolar','bpsd','beers','niceBip']});
Object.assign(drugs.citalopram,{uses:'ISRS para depressão. Em casos selecionados de agitação grave em Alzheimer, há evidência de benefício com limitações de segurança e de dose. Uso off-label para o BPSD.'});
Object.assign(drugs.escitalopram,{uses:'ISRS para depressão e ansiedade generalizada. Pondere o risco de QT e hiponatremia, especialmente com outros fatores de risco.'});

const listedAccess = {
 amitriptyline:['SUS · Básico','Amitriptilina 25 mg na RENAME e na REMUME SP.'],
 nortriptyline:['REMUME SP','Nortriptilina 25 mg para dispensação na rede municipal de São Paulo.'],
 imipramine:['REMUME SP','Imipramina 25 mg para dispensação na rede municipal de São Paulo.'],
 clomipramine:['SUS · Básico','Clomipramina 25 mg na RENAME e na REMUME SP.'],
 clonazepam:['SUS · conforme apresentação','Ver apresentação e rede responsável na RENAME e na REMUME SP.'],
 diazepam:['SUS · Básico','Diazepam em apresentações do componente básico. Confira indicação, apresentação e disponibilidade local.'],
 chlorpromazine:['SUS · Básico','Clorpromazina está na RENAME. Consulte apresentação, fluxo e estoque locais.'],
 haloperidol:['SUS · Básico','Haloperidol no componente básico. Confira apresentação e dispensação.'],
 carbamazepine:['SUS · Básico','Carbamazepina no componente básico. Confira apresentação e dispensação.'],
 gabapentin:['SUS · CEAF','Gabapentina no componente especializado, conforme indicação e PCDT.'],
 olanzapine:['SUS · CEAF','Olanzapina no componente especializado, conforme indicação e PCDT.'],
 ziprasidone:['SUS · CEAF','Ziprasidona no componente especializado, conforme indicação e PCDT.'],
};
for (const [id,access] of Object.entries(listedAccess)) {
  drugs[id].sus=access;
  drugs[id].restricted=access[0].includes('CEAF');
}

// Categories guide display. Individual profiles and clinical context determine suitability.
function isAntidepressant(id) {return ['ssri','snri','atypical','tca','maoi'].includes(drugs[id]?.category);}
function isAntipsychotic(id) {return ['ap1','ap2'].includes(drugs[id]?.category);}
function isHypnotic(id) {return ['benzo','z'].includes(drugs[id]?.category);}

const newRetailQuotes = {
  fluvoxamine:['50 mg · Luvox',30,[['Drogasil',194.93,'https://www.drogasil.com.br/luvox-50-mg-30-comprimidos-c1.html']]],
  brexpiprazole:['0,5 mg · Rexulti',30,[['Preço Pague Menos via Bula',207.99,'https://bula.com.br/pague-menos/p/rexulti-05mg-brexpiprazol-30-comprimidos-revestidos-5702150152145']]],
  amitriptyline:['25 mg',30,[['Drogasil',18.79,'https://www.drogasil.com.br/cloridrato-de-amitriptilina-25mg-ems-genericos-30-comprimidos-revestidos-c1.html'],['Pague Menos',16.89,'https://www.paguemenos.com.br/cloridrato-de-amitriptilina-25mg-30-comprimidos-genericos-ems/p']]],
  nortriptyline:['25 mg',30,[['Pague Menos',20.59,'https://www.paguemenos.com.br/cloridrato-de-nortriptilina-25mg-com-30-capsulas-generico-ranbaxy-p-c1/p']]],
  vortioxetine:['10 mg',30,[['Drogasil · EMS',128.99,'https://www.drogasil.com.br/vortioxetina-10-mg-x30-1474282.html'],['Drogasil · Vod',132.30,'https://www.drogasil.com.br/vod-vortioxetina-10mg-30-comprimidos-1495857.html']]],
  clonazepam:['0,5 mg',30,[['Pague Menos · Biochimico',5.19,'https://www.paguemenos.com.br/clonazepam-0-5mg-30-comprimidos-generico/p'],['Pague Menos · Geolab',5.89,'https://www.paguemenos.com.br/clonazepam-0-5mg-30-comprimidos-generico-geolab/p']]],
  zolpidem:['5 mg · orodispersível',30,[['Pague Menos',24.99,'https://www.paguemenos.com.br/hemitartarato-de-zolpidem-5mg-com-30-comprimidos-psicotropicos-p-c1-generico-biolab/p']]],
  eszopiclone:['2 mg · Prysma',30,[['Bula · oferta consultada',111.86,'https://bula.com.br/preco/prysma-eszopiclona-2mg-30-comprimidos-revestidos-7891317125608']]],
  zopiclone:['7,5 mg · Imovane',20,[['App Pharma · Drogaria Rosário',68.24,'https://apppharma.com.br/produto/imovane-mg-com-comprimidos-49870'],['App Pharma · Pague Menos',70.49,'https://apppharma.com.br/produto/imovane-mg-com-comprimidos-49870']]],
  haloperidol:['1 mg · Haldol',20,[['Drogasil',8.99,'https://www.drogasil.com.br/haldol-1mg-20-comprimidos-c1-1462502.html']]],
  buspirone:['5 mg · Stima',20,[['Drogasil',32.99,'https://www.drogasil.com.br/stima-5mg-20-comprimidos-c1-1442683.html']]],
  venlafaxine:['37,5 mg · liberação prolongada · genérico Eurofarma',30,[['Drogasil',32.39,'https://www.drogasil.com.br/cloridrato-de-venlafaxina-37-5-mg-30-comprimidos.html'],['Pague Menos',26.99,'https://www.paguemenos.com.br/cloridrato-de-venlafaxina-37-5mg-com-30-comprimidos-generico-eurofarma/p']],'21/11/2026'],
  desvenlafaxine:['50 mg',30,[['Drogasil',48.79,'https://www.drogasil.com.br/succinato-desvenlafaxina-50mg-biosintetica-genericos-30-comprimidos-c1.html']]],
  agomelatine:['25 mg',28,[['Drogasil',121.49,'https://www.drogasil.com.br/agomelatina-25mg-teva-genericos-28-comprimidos-c1-1223623.html']]],
  bromazepam:['3 mg',30,[['Drogasil',14.49,'https://www.drogasil.com.br/bromazepam-3mg-30-comprimidos-unio-qumica-genrico-c1.html']]],
  oxcarbazepine:['300 mg',30,[['Pague Menos',25.79,'https://www.paguemenos.com.br/oxcarbazepina-300mg-com-30-comprimidos-generico-ranbaxy/p']]],
  paroxetine:['20 mg',30,[['Pague Menos',13.39,'https://www.paguemenos.com.br/cloridrato-de-paroxetina-20mg-com-30-comprimidos-genericos-ems/p']]],
  gabapentin:['300 mg',30,[['Drogasil',56.99,'https://www.drogasil.com.br/gabapentina-300-mg-biosintetica-genericos-30-capsulas-c1.html']]],
};
for(const [id,[strength,qty,offers,observedAt='16/11/2026']] of Object.entries(newRetailQuotes)) pricing[id]={strength,qty,offers,observedAt};
