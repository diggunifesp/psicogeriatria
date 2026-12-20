Object.assign(sources, {
  lmr:['Anvisa · Lista de Medicamentos de Referência, 10/07/2026','https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/medicamentos/medicamentos-de-referencia/lista-de-medicamentos-de-referencia'],
  doseAgitation:['Davies et al. · Esquemas iniciais em agitação no Alzheimer ou demência mista','https://pmc.ncbi.nlm.nih.gov/articles/PMC5944080/'],
  doseRexulti:['FDA · Bula Rexulti','https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/205422s017lbl.pdf'],
  doseDayvigo:['Anvisa · Dayvigo','https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/novos-medicamentos-e-indicacoes/dayvigo-r-lemborexante-novo-registro'],
  doseAdmet:['ADMET 2 · Metilfenidato em apatia','https://pmc.ncbi.nlm.nih.gov/articles/PMC8477302/'],
  doseCipramil:['Bula · Cipramil 20 mg','https://img.drogasil.com.br/raiadrogasil_bula/CIPRAMIL.pdf'],
  doseDonaren:['Apsen · Bula Donaren 50 mg','https://produtos.apsen.com.br/donaren'],
  doseDaforin:['Bula · Daforin solução oral','https://bula-anvisa.s3.sa-east-1.amazonaws.com/1356905980174_paciente.pdf'],
  dosePatz:['Bula profissional · Patz GTS','https://uploads.consultaremedios.com.br/drug_leaflet/pro/Bula-Patz-GTS-Profissional-Consulta-Remedios.pdf'],
  doseGabapentin:['Aché · Bula gabapentina','https://www.ache.com.br/produto/genericos-sob-prescricao/gabapentina/'],
  doseLeponex:['Viatris · Bula Leponex','https://www.viatris.com.br/-/media/project/common/viatriscombr/pdf/leaflets_legacy_myl_brazil/leponex_bula_profissional_de_saude.pdf'],
  doseRivotril:['Bula · Rivotril solução oral','https://img.drogasil.com.br/raiadrogasil_bula/Rivotril-25mg-Solucao-Oral-Biopas.pdf'],
  doseRisperdal:['Janssen · Bula Risperdal solução oral','https://assets.jnjlabels.com/innovativemedicine/latam/brasil/risperdal-pub-vp-sol-or.pdf'],
  doseAquarela:['Aché · Bula Aquarela suspensão','https://www.ache.com.br/produto/biosintetica-sob-prescricao/aquarela-suspensao-oral/'],
  doseEsc:['Eurofarma · Bula Esc solução oral','https://eurofarma.com.br/produtos/bulas/view/patient/pt/bula-esc-solucao-oral.html'],
  doseRitalina:['Novartis · Bula Ritalina 10 mg','https://portal.novartis.com.br/medicamentos/wp-content/uploads/2021/10/Bula-RITALINA-Comprimido-Paciente.pdf'],
  doseAmitriptyline:['NHS · Amitriptilina na dor neuropática','https://www.selondonics.org/wp-content/uploads/dlm_uploads/2022/11/Neuropathic-Pain-Adults-guidance-FINAL-June-2022-.pdf'],
  doseNortriptyline:['University of Iowa · Dor persistente em idosos','https://geriatricpain.org/sites/geriatricpain.org/files/2021-03/persistent_pain_guideline_2015_electronic.pdf'],
  doseBuspirone:['Bula profissional · Ansitec','https://www.farmaciaipam.com.br/_uploads/ProdutoDownload/produto_439.pdf'],
  doseLurasidone:['FDA · Bula Latuda','https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/200603s041lbl.pdf'],
  doseLamotrigine:['FDA · Bula Lamictal','https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/020241s068s069%2C020764s061s062%2C022251s032s033lbl.pdf'],
  doseRivastigmine:['EMA · Exelon','https://www.ema.europa.eu/pt/medicines/human/EPAR/exelon'],
  doseDonepezil:['Aché · Bula donepezila','https://www.ache.com.br/produto/genericos-sob-prescricao/cloridrato-de-donepezila/'],
  doseGalantamine:['Libbs · Bula profissional Coglive','https://www.libbs.com.br/wp-content/uploads/2016/07/doc-2.-Bula-Profissional_Coglive.pdf'],
  galantamineLmr:['Anvisa · Lista de medicamentos de referência e excluídos','https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/medicamentos/medicamentos-de-referencia/lista-de-medicamentos-de-referencia'],
  doseDoxepin:['DailyMed · Bula Silenor','https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1bec1223-5239-4eb6-a9e8-62444106d2c0'],
  doseEszopiclone:['DailyMed · Bula Lunesta','https://www.dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=3821f4b7-a3c8-4920-ba80-18aa96532c09&type=pdf'],
  doseZolpidem:['Einstein · Manual farmacêutico zolpidem','https://aplicacoes.einstein.br/manualfarmaceutico/Paginas/RelacaoMedicamentos.aspx?busca=&filtro=l&itemID=ZOLPIDEM&tipo='],
  doseNeozine:['Bula · Neozine gotas','https://img.drogasil.com.br/raiadrogasil_bula/Neozine-Sanofi.pdf'],
  doseQuetiapine:['Bula · Seroquel de liberação imediata','https://bulas-ecommerce.s3.sa-east-1.amazonaws.com/bula_seroquel_paciente_d95e3fc0-03fa-4e3a-83eb-2bc64657962c.pdf'],
  doseHezo:['Bula profissional · Hezo','https://bula.gratis/supera_farma_laboratorios_s_a/1/hezo/profissional'],
  doseGeriBd:['GERI-BD · Lítio e divalproato na mania em idosos','https://pmc.ncbi.nlm.nih.gov/articles/PMC6214451/'],
  doseGeriPain:['Dor neuropática · Tratamento farmacológico em idosos','https://pmc.ncbi.nlm.nih.gov/articles/PMC11634925/'],
  doseRls:['Mayo Clinic Proceedings · Algoritmo para pernas inquietas','https://doi.org/10.1016/j.mayocp.2020.12.026'],
  doseSpravato:['Janssen · Bula brasileira Spravato','https://assets.jnjlabels.com/innovativemedicine/latam/brasil/spravato-pub-vps.pdf'],
});
const doseNumber = value => value.toLocaleString('pt-BR',{maximumFractionDigits:6});

function makePresentations(forms, salt='') {
  return Object.entries(forms).flatMap(([kind,strengths])=>{
    const [name,unit,route,suffix='']=presentationKinds[kind];
    return strengths.map(amount=>({group:[salt,name].filter(Boolean).join(' · '),strength:doseNumber(amount)+' mg'+suffix,amount,unit,route,
      step:unit==='mL'?null:1,ref:'cmed'}));
  });
}
const verifiedProducts = {
  citalopram:[{group:'Cipramil · comprimido oral',strength:'20 mg',amount:20,unit:'comprimido',route:'oral',step:0.5,ref:'doseCipramil'}],
  trazodone:[{group:'Donaren · comprimido oral',strength:'50 mg',amount:50,unit:'comprimido',route:'oral',step:0.5,ref:'doseDonaren'}],
  methylphenidate:[{group:'Ritalina · comprimido oral',strength:'10 mg',amount:10,unit:'comprimido',route:'oral',step:0.5,ref:'doseRitalina'}],
  clozapine:[{group:'Leponex · comprimido oral',strength:'25 mg',amount:25,unit:'comprimido',route:'oral',step:0.5,ref:'doseLeponex'}],
  clonazepam:[{group:'Rivotril · gotas',strength:'2,5 mg/mL · 0,1 mg/gota',amount:0.1,unit:'gota',route:'oral',step:1,ref:'doseRivotril'}],
  escitalopram:[{group:'Esc · gotas',strength:'20 mg/mL · 1 mg/gota',amount:1,unit:'gota',route:'oral',step:1,ref:'doseEsc'}],
  fluoxetine:[{group:'Daforin · gotas',strength:'20 mg/mL · 1 mg/gota',amount:1,unit:'gota',route:'oral',step:1,ref:'doseDaforin'}],
  zolpidem:[{group:'Patz GTS · gotas',strength:'10 mg/mL · 0,5 mg/gota',amount:0.5,unit:'gota',route:'oral',step:1,ref:'dosePatz'}],
  levomepromazine:[{group:'Neozine · gotas',strength:'40 mg/mL · 1 mg/gota',amount:1,unit:'gota',route:'oral',step:1,ref:'doseNeozine'}],
  risperidone:[{group:'Risperdal · solução oral',strength:'1 mg/mL',amount:1,unit:'mL',route:'oral',step:0.25,ref:'doseRisperdal'}],
  aripiprazole:[{group:'Aquarela · suspensão oral',strength:'1 mg/mL',amount:1,unit:'mL',route:'oral',step:null,ref:'doseAquarela'}],
};

// O primeiro nome é o originador quando ele permanece disponível no Brasil;
// nos demais casos, a interface identifica o produto de referência atual da Anvisa.
const commercialProducts = {
  sertraline:{reference:'Zoloft',others:['Tolrest']},
  escitalopram:{reference:'Lexapro',others:['Esc ODT']},
  bupropion:{reference:'Wellbutrin XL',others:['Bup']},
  duloxetine:{reference:'Cymbalta'},
  mirtazapine:{reference:'Remeron Soltab',others:['Mirtazapina Sandoz']},
  fluoxetine:{reference:'Prozac',others:['Daforin']},
  citalopram:{reference:'Cipramil',others:['Procimax']},
  risperidone:{reference:'Risperdal'},
  quetiapine:{reference:'Seroquel',others:['Seroquel XRO','Quetipin SO']},
  trazodone:{reference:'Donaren',others:['Donaren Retard','Inseris XR']},
  lithium:{reference:'Carbolitium',others:['Carbolitium CR']},
  lamotrigine:{reference:'Lamictal'},
  valproate:{reference:'Depakene',others:['Depakote','Depakote ER']},
  clozapine:{reference:'Leponex'},
  aripiprazole:{reference:'Aristab',others:['Arpejo','Aquarela'],originator:false},
  lemborexant:{reference:'Dayvigo',label:'Produto registrado na Anvisa'},
  melatonin:{note:'Sem medicamento de referência para melatonina de liberação imediata na LMR consultada; suplementos variam em concentração e fabricante.'},
  fluvoxamine:{reference:'Luvox'},
  paroxetine:{reference:'Aropax',others:['Paxil CR','Pondera']},
  venlafaxine:{reference:'Efexor',others:['Veniz XR']},
  desvenlafaxine:{reference:'Pristiq'},
  vortioxetine:{reference:'Brintellix'},
  agomelatine:{reference:'Valdoxan'},
  vilazodone:{reference:'Aymee',originator:false},
  amitriptyline:{reference:'Amytril',originator:false},
  nortriptyline:{reference:'Pamelor'},
  imipramine:{reference:'Imipra',originator:false},
  clomipramine:{reference:'Anafranil',others:['Sigma Clo']},
  tranylcypromine:{known:['Parnate'],note:'Não consta como medicamento de referência na LMR consultada; confirme registro e disponibilidade antes da prescrição.'},
  buspirone:{reference:'Ansitec',originator:false},
  pregabalin:{reference:'Lyrica',others:['Dorene Tabs','Prebictal']},
  gabapentin:{reference:'Neurontin'},
  brexpiprazole:{reference:'Rexulti'},
  olanzapine:{reference:'Zyprexa'},
  haloperidol:{reference:'Haldol',others:['Haldol Decanoato','Uni Haloper']},
  lurasidone:{reference:'Latuda'},
  ziprasidone:{reference:'Geodon'},
  paliperidone:{reference:'Invega',others:['Invega Sustenna','Invega Trinza']},
  carbamazepine:{reference:'Tegretol',others:['Tegretol CR']},
  oxcarbazepine:{reference:'Trileptal'},
  clonazepam:{reference:'Rivotril'},
  diazepam:{reference:'Valium',others:['Uni-Diazepax']},
  lorazepam:{reference:'Lorax'},
  alprazolam:{reference:'Frontal',others:['Frontal XR']},
  bromazepam:{reference:'Lexotan',others:['Somalium']},
  zolpidem:{reference:'Stilnox',others:['Patz','Nuit Flash']},
  zopiclone:{reference:'Imovane'},
  eszopiclone:{reference:'Prysma',others:['Hezo'],originator:false},
  chlorpromazine:{reference:'Amplictil',others:['Clorpromaz']},
  levomepromazine:{reference:'Neozine'},
  sulpiride:{reference:'Equilid'},
  amisulpride:{reference:'Socian'},
  midazolam:{reference:'Dormonid',others:['Midazolam Teuto']},
  flurazepam:{known:['Dalmadorm'],note:'Nome comercial tradicional; não consta como medicamento de referência na LMR consultada. Confirme disponibilidade atual.'},
  clobazam:{reference:'Frisium'},
  ketamine:{reference:'Ketamin',others:['Ketamin NP'],label:'Escetamina injetável de referência'},
  esketamine:{reference:'Spravato'},
  methylphenidate:{reference:'Ritalina',others:['Ritalina LA','Concerta']},
  rivastigmine:{reference:'Exelon'},
  donepezil:{reference:'Eranz'},
  galantamine:{reference:'Reminyl ER',others:['Coglive','Elatium'],label:'Original',note:'Fabricação do original descontinuada no Brasil; confirme a disponibilidade. Há genéricos de liberação prolongada.'},
  memantine:{reference:'Ebix',others:['Alois','Moriale ODT']},
  donanemab:{reference:'Kisunla',label:'Marca registrada'},
  lecanemab:{reference:'Leqembi',label:'Marca registrada'},
  pramipexole:{reference:'Dicloridrato de pramipexol — Farmanguinhos/Eurofarma',others:['Sifrol'],originator:false},
  doxepinLow:{short:'Manipulação sob prescrição no Brasil',note:'Sem apresentação oral industrializada identificada no Brasil.'},
  ferrous:{note:'Sem marca de referência para sulfato ferroso na LMR consultada; confirme o sal e os mg de ferro elementar do produto.'},
};

function commercialSummary(id) {
  const item=commercialProducts[id];
  if(!item) return 'Nomes comerciais a confirmar no Bulário e na LMR da Anvisa.';
  if(item.reference){
    const label=item.label??(item.originator===false?'Referência Anvisa atual':'Original / referência');
    return `${label}: ${item.reference}${item.others?.length?' · Outros nomes: '+item.others.join(', '):''}${item.note?' · '+item.note:''}`;
  }
  return `${item.known?.length?'Nome conhecido: '+item.known.join(', ')+' · ':''}${item.note}`;
}
function commercialShort(id) {
  const item=commercialProducts[id];
  if(item?.short) return item.short;
  return item?.reference ? [item.reference,...(item.others??[])].join(' · ') : (item?.known??[]).join(' · ');
}
function commercialSearchTerms(id) {
  const item=commercialProducts[id];
  return [item?.reference,...(item?.others??[]),...(item?.known??[])].filter(Boolean).join(' ');
}

function drugPresentations(id) {
  const generic=id==='valproate'?valproateForms.flatMap(([salt,forms])=>makePresentations(forms,salt)):makePresentations(strengthsByDrug[id]??{});
  if(id==='lemborexant') generic.forEach(form=>{form.ref='doseDayvigo';});
  return [...generic,...(verifiedProducts[id]??[])];
}
function doseTotal(form, quantity) {
  if(!form?.unit||!Number.isFinite(quantity)||quantity<=0) return null;
  if(form.step!==null&&Math.abs(quantity/form.step-Math.round(quantity/form.step))>1e-9) return null;
  const total=Number((form.amount*quantity).toFixed(6));
  return total>0?total:null;
}

const ordinaryStarts = {
  sertraline:['25–50 mg VO pela manhã','Em fragilidade, prefira o limite inferior.', 'maudsley'],
  escitalopram:['5 mg VO pela manhã','Reveja QT, interações e eletrólitos.', 'maudsley'],
  duloxetine:['30 mg VO 1×/dia','Reveja função renal e hepática. Use cápsula inteira.', 'maudsley'],
  venlafaxine:['37,5 mg VO pela manhã (liberação prolongada)','Reveja PA, retirada prévia e função renal.', 'maudsley'],
  bupropion:['150 mg XL VO pela manhã','Reveja função renal e risco de convulsão. Confira se o produto é XL.', 'maudsley'],
  fluoxetine:['20 mg VO pela manhã','Referência geriátrica. Pondere meia-vida longa, interações e fragilidade.', 'maudsley'],
  mirtazapine:['15 mg VO à noite','Referência para depressão. Reveja sonolência diurna, quedas e peso.', 'maudsley'],
  vortioxetine:['5 mg VO 1×/dia','Referência em pessoas com 65 anos ou mais.', 'maudsley'],
  amitriptyline:['10 mg VO à noite, se o alvo for dor neuropática','Uso selecionado. Reveja efeitos anticolinérgicos, ortostase e ECG.', 'doseAmitriptyline'],
  nortriptyline:['10 mg VO à noite, se o alvo for dor neuropática','Uso selecionado. Reveja efeitos anticolinérgicos, ortostase e ECG.', 'doseNortriptyline'],
  buspirone:['5 mg VO 3×/dia','Dose inicial de bula. Reveja função renal, hepática e interações CYP3A4.', 'doseBuspirone'],
  brexpiprazole:['0,5–1 mg VO 1×/dia','Como adjuvante em depressão maior. Reveja interações e ajustes renal/hepático.', 'doseRexulti'],
  aripiprazole:['2,5 mg VO 1×/dia','Dose inicial em idosos no OPTIMUM, como adjuvante na depressão resistente. Confirme a apresentação e o dispositivo.', 'optimum'],
  esketamine:['A bula brasileira desaconselha o uso a partir de 65 anos','Para pacientes elegíveis, siga a bula e o protocolo de administração supervisionada.', 'doseSpravato'],
  lithium:['Definir com a equipe após função renal, interações e alvo de litemia','Escolha a dose e a formulação conforme a fase clínica e programe a primeira litemia.', 'bipolar'],
  valproate:['Definir por formulação, fragilidade e fase clínica','Revise hemograma, plaquetas, função hepática e equivalência entre sais.', 'maudsley'],
  lamotrigine:['25 mg VO 1×/dia nas duas primeiras semanas','Apenas na ausência de valproato e de indutores relevantes. Com essas interações ou reinício, use a titulação específica. Faça vigilância de rash.', 'doseLamotrigine'],
  lurasidone:['20 mg VO 1×/dia com refeição de pelo menos 350 kcal','Referência para depressão bipolar I. Reveja função renal/hepática e interações CYP3A4.', 'doseLurasidone'],
  quetiapine:['25 mg VO/dia (liberação imediata)','Referência geriátrica de bula para início. Titule conforme fase, tolerabilidade, ortostase e sedação. Em manutenção, considere a dose eficaz já em uso.', 'doseQuetiapine'],
  galantamine:['8 mg VO 1×/dia pela manhã, de preferência com alimento','Manter por pelo menos 4 semanas antes de considerar 16 mg/dia. Rever tolerabilidade, função renal e função hepática antes de titular.', 'doseGalantamine'],
  memantine:['5 mg VO 1×/dia','Titule conforme tolerância e depuração de creatinina. Com ClCr de 5–29 mL/min, limite a dose a 10 mg/dia.', 'doseMemantine'],
};

const bpsdStarts = {
  risperidone:['0,25 mg VO 1×/dia em pacientes frágeis','Referência para agitação no Alzheimer ou demência mista. Na solução Risperdal 1 mg/mL, corresponde a 0,25 mL.', 'doseAgitation'],
  aripiprazole:['1 mg VO 1×/dia em pacientes frágeis','Referência para agitação no Alzheimer ou demência mista. Confirme a suspensão e o medidor. Vigie acatisia.', 'doseAgitation'],
  quetiapine:['12,5 mg VO à noite em pacientes frágeis','Referência para agitação no Alzheimer ou demência mista. Em Lewy, Parkinson ou DFT, requer discussão especializada. Confirme que a apresentação permite obter essa dose.', 'doseAgitation'],
  brexpiprazole:['0,5 mg VO 1×/dia nos dias 1 a 7','Referência da bula dos EUA para agitação associada ao Alzheimer. Uso off-label para este alvo no Brasil.', 'doseRexulti'],
  citalopram:['5 mg VO 1×/dia em pacientes frágeis','Referência off-label para agitação no Alzheimer ou demência mista. Confira se é possível obter 5 mg com precisão. Para outros alvos, a evidência de dose é limitada.', 'doseAgitation'],
  carbamazepine:['25 mg VO 2×/dia em pacientes frágeis','Referência off-label para agitação refratária no Alzheimer ou demência mista. Revise interações, sódio e hemograma.', 'doseAgitation'],
  trazodone:['25 mg VO 2×/dia','Referência para agitação em demência. Em DFT, individualize pela indicação, ortostase e sedação.', 'maudsley'],
  clozapine:['Até 12,5 mg VO à noite como dose inicial no Parkinson','Após falha da conduta padrão, sob acompanhamento especializado e monitorização hematológica obrigatória.', 'doseLeponex'],
  methylphenidate:['5 mg VO 2×/dia, liberação imediata','Esquema inicial do ADMET 2, para apatia no Alzheimer. No comprimido de Ritalina 10 mg, 5 mg correspondem a meio comprimido. Vigie PA, pulso, apetite e peso.', 'doseAdmet'],
  rivastigmine:['Adesivo 4,6 mg/24 h ou 1,5 mg VO 2×/dia com refeições','Referência para início do tratamento cognitivo. A indicação e tolerabilidade dependem da etiologia e da via.', 'doseRivastigmine'],
  donepezil:['5 mg VO 1×/dia','Referência para início do tratamento cognitivo. Em Lewy, reveja pulso, síncope e interações.', 'doseDonepezil'],
  sertraline:['25 mg VO pela manhã','Referência geriátrica conservadora. Nos sintomas selecionados da DFT, a evidência direta de dose é limitada.', 'maudsley'],
};

const sleepStarts = {
  lemborexant:['5 mg VO pouco antes de deitar','Reserve pelo menos 7 horas até o despertar planejado. Individualize exposição e risco de quedas.', 'doseDayvigo'],
  doxepinLow:['3 mg VO à noite, em idosos','Referência internacional para manutenção do sono. Confirme a disponibilidade do insumo para manipulação.', 'doseDoxepin','brSleep'],
  eszopiclone:['1 mg VO imediatamente antes de deitar, em referência internacional','Confirme se há apresentação apropriada. A bula de Hezo orienta manter o comprimido inteiro. Uso excepcional em idosos.', 'doseEszopiclone','doseHezo'],
  zolpidem:['5 mg VO ao deitar, se for usada a formulação oral imediata','Uso excepcional em idosos. Use a bula da apresentação selecionada para conferir via e formulação.', 'doseZolpidem'],
  melatonin:['3 mg VO de liberação imediata ao deitar para TCSREM','Referência AASM. Confira a apresentação e sua concentração. Em alteração de fase, use um plano baseado no horário de sono.', 'remGuide'],
  clonazepam:['0,25 mg ao deitar em doença neurodegenerativa','Referência AASM para TCSREM. Confirme apresentação apropriada. A solução de 0,1 mg/gota não fornece exatamente 0,25 mg em gotas inteiras.', 'remGuide'],
  pramipexole:['0,125 mg VO ao deitar','Referência para TCSREM selecionado. Revise função renal, ortostase e risco de alucinações.', 'remGuide'],
  rivastigmine:['Adesivo transdérmico de 4,6 mg/24 h','Referência inicial para TCSREM em cenários selecionados. Confira indicação e pondere náuseas e bradicardia.', 'remGuide'],
  gabapentin:['100 mg VO/dia como início conservador para dor neuropática em idosos','Ajuste à função renal. As apresentações da CMED consultada começam em 300 mg. Para obter 100 mg, confirme uma apresentação apropriada.', 'doseGeriPain','doseGabapentin'],
  pregabalin:['25 mg VO/dia como início conservador para dor neuropática em idosos','Ajuste à função renal. Reveja sedação, edema, marcha e outros depressores do SNC.', 'doseGeriPain'],
  ferrous:['Definir pelos exames e pela quantidade de ferro elementar','Confira ferritina, saturação de transferrina, via, tolerância e formulação.', 'rls'],
};

const restlessLegStarts = {
  gabapentin:['100 mg VO/dia em maiores de 65 anos','Referência 1–2 horas antes do início habitual dos sintomas. Ajuste à função renal e confirme uma apresentação adequada.', 'doseRls'],
  pregabalin:['50 mg VO/dia em maiores de 65 anos','Referência 1–2 horas antes do início habitual dos sintomas. Ajuste à função renal e reveja tolerabilidade.', 'doseRls'],
};
const maniaStarts = {
  lithium:['300 mg VO/dia como referência do ensaio GERI-BD','Individualize por função renal, hidratação, interações e alvo de litemia. Uso em avaliação especializada.', 'doseGeriBd'],
  valproate:['Divalproato 500 mg VO/dia como referência do ensaio GERI-BD','Individualize por fragilidade e formulação. Reveja sedação, função hepática, hemograma e níveis séricos.', 'doseGeriBd'],
};

function clinicalStart(id,scenario,item) {
  const inSleep=scenario.condition==='sleep';
  if(id==='memantine'&&scenario.condition==='cognitive'&&scenario.cognition!=='alzheimer') {
    return ['Individualizar com a equipe','A dose de referência é para Alzheimer. Em Lewy ou Parkinson, o uso é off-label e requer avaliação da indicação e da função renal.', 'nice','pd'];
  }
  if(scenario.condition==='bipolar'&&scenario.subtype==='mania'&&maniaStarts[id]) return maniaStarts[id];
  if(inSleep&&scenario.subtype==='rls'&&restlessLegStarts[id]) return restlessLegStarts[id];
  if(inSleep&&id==='melatonin'&&scenario.subtype==='delayed') return ['Individualizar dose e horário pelo padrão circadiano','Use diário de sono e horário habitual para definir o momento de administração.', 'circadian'];
  if(scenario.condition==='bpsd') {
    const targets=item?.details.map(detail=>detail.target)??[];
    if(['citalopram','risperidone','aripiprazole','quetiapine'].includes(id)&&
      (!['alzheimer','vascular'].includes(scenario.cognition)||!targets.includes(bpsdClusters.agitation))) {
      return ['Individualizar para o sintoma-alvo e o subtipo de demência',
        'A referência de início na agitação do Alzheimer ou da demência mista tem aplicabilidade limitada neste cenário.', 'bpsd'];
    }
    if(id==='methylphenidate'&&scenario.cognition!=='alzheimer') {
      return ['Individualizar com a equipe pelo sintoma-alvo',
        'A dose do ADMET 2 foi estudada em apatia associada ao Alzheimer.', 'doseAdmet'];
    }
  }
  return (inSleep?sleepStarts[id]:['bpsd','cognitive'].includes(scenario.condition)?bpsdStarts[id]:null)??ordinaryStarts[id];
}

function presentationSummary(id) {
  const groups={};
  for(const form of drugPresentations(id).filter(form=>['cmed','doseDayvigo','modafinilBr','lisdexamfetamineBr'].includes(form.ref))) {
    (groups[form.group]??=[]).push(form.strength);
  }
  return Object.entries(groups).map(([name,strengths])=>name+' '+strengths.join(', ')).join(' · ')||
    presentationNotes[id]||'Apresentações a confirmar no Bulário da Anvisa.';
}

function renderClinicalDose(id,item) {
  const [dose,note]=clinicalStart(id,state,item)??['Dose a individualizar','Consulte a bula e a referência da indicação antes de iniciar.','bula'];
  const context=pendingCriteria(item)?'Se os critérios do cartão forem atendidos. ':'';
  return `<dl class="clinical-dose">
    <div><dt>Dose inicial de referência</dt><dd><strong>${dose}</strong><span class="dose-note">${context}${note}</span></dd></div>
  </dl>`;
}
