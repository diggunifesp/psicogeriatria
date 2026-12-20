// Retail offers retrieved on 21/11/2026. Prices and local stock can change.
// Each offer is the price of the stated package, before delivery costs.
// referenceUnit marks supervised treatments: never extrapolate these to daily use.
const additionalRetailPrices = {
  melatonin:{strength:'3 mg · cápsula manipulada',qty:30,note:'As farmácias não especificam o perfil de liberação desta formulação manipulada; não foi usado suplemento de 0,21 mg no cálculo.',offers:[
    ['Dermaco',28.00,'https://www.dermaco.com.br/ProdutoId_380,19/Saude/Cicatrizacao/Melatonina-3mg-30-Capsulas.html'],
    ['TM Pharma · preço geral',29.90,'https://www.tmpharma.com.br/melatonina-3mg-30-capsulas'],
  ]},
  vilazodone:{strength:'20 mg · comprimido · Aymee',qty:30,offers:[
    ['Drogal',193.89,'https://www.drogal.com.br/aymee-20mg-30-comprimidos-revestidos/p'],
    ['Drogaria Globo',212.99,'https://www.drogariaglobo.com.br/aymee-20mg-com-30-comprimidos/p'],
  ]},
  imipramine:{strength:'25 mg · comprimido · Imipra',qty:20,offers:[
    ['Drogaria Catarinense',12.28,'https://www.drogariacatarinense.com.br/imipra-com-20-comprimidos-revestidos-25mg/p'],
    ['Drogaria Venancio',12.39,'https://www.drogariavenancio.com.br/imipra-25mg-20-comprimidos/p'],
  ]},
  clomipramine:{strength:'25 mg · drágea · Anafranil',qty:20,offers:[
    ['Drogal',54.29,'https://www.drogal.com.br/anafranil-25mg-20-drag-c1/p'],
    ['Pague Menos',53.99,'https://www.paguemenos.com.br/anafranil-25mg-drg-20-p/p'],
  ]},
  tranylcypromine:{strength:'10 mg · comprimido revestido · Parnate',qty:20,offers:[
    ['Drogasil · cotação única',47.79,'https://www.drogasil.com.br/parnate-10-mg-20-drageas-c1.html'],
  ]},
  pregabalin:{strength:'75 mg · cápsula · genérico EMS',qty:30,offers:[
    ['Pague Menos',19.59,'https://www.paguemenos.com.br/pregabalina-75mg-com-30-capsulas-psicotropico-p-c1-generico-ems/p'],
    ['Drogasil',23.99,'https://www.drogasil.com.br/pregabalina-75mg-ems-genericos-com-30-capsulas-c1.html'],
  ]},
  olanzapine:{strength:'2,5 mg · comprimido · genérico EMS',qty:30,offers:[
    ['Pague Menos',28.99,'https://www.paguemenos.com.br/olanzapina-2-5mg-com-30-comprimidos-generico-ems/p'],
    ['Farmácias São João',38.20,'https://www.saojoaofarmacias.com.br/olanzapina-generico-ems-25mg-30-comprimidos-revestidos-c1-10005835/p'],
  ]},
  lurasidone:{strength:'20 mg · comprimido · Latuda',qty:30,offers:[
    ['Drogaria Catarinense',198.60,'https://www.drogariacatarinense.com.br/latuda--c-30-cpr-rev-20mg/p'],
    ['Drogasil',245.06,'https://www.drogasil.com.br/latuda-20mg-30-comprimidos-c1.html'],
  ]},
  ziprasidone:{strength:'40 mg · cápsula · Geodon',qty:30,offers:[
    ['Drogal · catálogo Geodon',616.89,'https://www.drogal.com.br/Geodon'],
    ['Drogasil',693.96,'https://www.drogasil.com.br/geodon-40-mg-30-capsulas-c1.html'],
  ]},
  paliperidone:{strength:'3 mg · comprimido de liberação prolongada · Invega',qty:28,offers:[
    ['Pague Menos',543.99,'https://www.paguemenos.com.br/invega-3mg-com-28-comprimidos-revestidos/p'],
    ['Drogasil',564.65,'https://www.drogasil.com.br/invega-3-mg-28-comprimidos.html'],
  ]},
  methylphenidate:{strength:'10 mg · comprimido de liberação imediata · genérico Nova Química',qty:30,offers:[
    ['Pague Menos',15.49,'https://www.paguemenos.com.br/cloridrato-de-metilfenidato-10mg-30-comprimidos-generico-nova-quimica/p'],
    ['Drogaria Venancio',32.79,'https://www.drogariavenancio.com.br/clor-metilfenidato-10mg-30com--a3--g--multilab/p'],
  ]},
  rivastigmine:{strength:'1,5 mg · cápsula · genérico Biosintética',qty:30,offers:[
    ['Pague Menos',115.99,'https://www.paguemenos.com.br/hermitartarato-de-rivastigmina-1-5mg-com-30-capsulas-generico-biosintetica/p?idsku=49522'],
    ['Drogaria Venancio',160.00,'https://www.drogariavenancio.com.br/hemitartarato-de-rivastigmina-15-mg-biosintetica-30-comprimidos-/p'],
  ]},
  donepezil:{strength:'5 mg · comprimido · genérico Geolab',qty:30,offers:[
    ['Pague Menos',44.59,'https://www.paguemenos.com.br/cloridrato-de-donepezila-5mg-com-30-comprimidos-psicotropicos-p-c1-generico-geolab/p'],
    ['Drogaria Venancio',57.87,'https://www.drogariavenancio.com.br/cloridrato-de-donepezila-5mg-geolab-com-30-comprimidos-revestidos-/p'],
  ]},
  galantamine:{strength:'8 mg · cápsula de liberação prolongada · Coglive',qty:30,offers:[
    ['Drogaria Venancio',128.19,'https://www.drogariavenancio.com.br/Coglive-8mg-Com-30-Capsulas/p'],
    ['Pague Menos',129.99,'https://www.paguemenos.com.br/coglive-8mg-30-comprimidos-p/p'],
  ]},
  pramipexole:{strength:'0,125 mg do sal · comprimido de liberação imediata',qty:30,note:'A concentração informada é do dicloridrato de pramipexol monoidratado; 0,125 mg do sal corresponde a 0,087 mg de pramipexol.',offers:[
    ['Pague Menos · Prati-Donaduzzi',17.59,'https://www.paguemenos.com.br/dicloridrato-de-pramipexol-0-125mg-com-30-comprimidos-generico-prati-donaduzzi/p'],
    ['Drogaria Venancio · Quera',21.84,'https://www.drogariavenancio.com.br/quera-0125mg-30-comprimidos/p?idsku=78320'],
  ]},
  ferrous:{strength:'40 mg de ferro elementar · comprimido · Ferronil',qty:50,offers:[
    ['Droga Raia',7.15,'https://www.drogaraia.com.br/ferronil-40mg-50-comprimidos-revestidos.html'],
    ['Pague Menos',13.99,'https://www.paguemenos.com.br/ferronil-com-50-comprimidos-novo/p'],
  ]},
  memantine:{strength:'10 mg · comprimido · genérico',qty:30,offers:[
    ['Pague Menos · Biolab',19.99,'https://www.paguemenos.com.br/cloridrato-de-memantina-10mg-com-30-comprimidos-generico-actavis/p'],
    ['Drogasil · Sandoz',29.49,'https://www.drogasil.com.br/cloridrato-de-memantina-10mg-sandoz-genericos-com-30-comprimidos-revestidos-c1.html'],
  ]},
  carbamazepine:{strength:'200 mg · comprimido · genérico União Química',qty:30,offers:[
    ['Drogal',9.69,'https://www.drogal.com.br/carbamazepina-200mg-30-comprimidos/p'],
    ['Pague Menos',12.39,'https://www.paguemenos.com.br/carbamazepina-200mg-com-30-comprimidos-generico-uniao-quimica/p'],
  ]},
  diazepam:{strength:'5 mg · comprimido · genérico Neo Química',qty:30,offers:[
    ['Drogaria Venancio',11.24,'https://www.drogariavenancio.com.br/diazepam-5mg-com-30-comprimidos/p'],
    ['Drogal',9.99,'https://www.drogal.com.br/diazepam-5mg-neo-quimica-30-comprimidos/p'],
  ]},
  lorazepam:{strength:'1 mg · comprimido · Lorax',qty:30,offers:[
    ['Pague Menos',33.59,'https://www.paguemenos.com.br/lorax-1mg-comprimidos30-p/p'],
    ['Drogal',31.39,'https://www.drogal.com.br/lorax-1mg-30-comprimidos/p'],
  ]},
  alprazolam:{strength:'0,5 mg · comprimido · genérico',qty:30,offers:[
    ['Drogaria Venancio · Medley',6.19,'https://www.drogariavenancio.com.br/alprazolam-05mg-medley-30-comprimidos/p'],
    ['Pague Menos · Aché',2.99,'https://www.paguemenos.com.br/alprazolam-0-5mg-com-30-comprimidos-generico-biosintetica/p'],
  ]},
  chlorpromazine:{strength:'25 mg · comprimido · Amplictil',qty:20,offers:[
    ['Drogaria Venancio',9.00,'https://www.drogariavenancio.com.br/amplictil-25mg-sanofi-20-comprimidos-revestidos/p'],
    ['Pague Menos',10.19,'https://www.paguemenos.com.br/amplictil-25mg-20-comprimidos-revestidos/p'],
  ]},
  levomepromazine:{strength:'25 mg · comprimido · Neozine',qty:20,offers:[
    ['Drogaria Venancio',13.69,'https://www.drogariavenancio.com.br/neozine-25mg-com-20-comprimidos/p'],
    ['Drogal',12.89,'https://www.drogal.com.br/neozine-25mg-20-comprimidos-revestidos/p'],
  ]},
  sulpiride:{strength:'50 mg · cápsula · Equilid',qty:20,offers:[
    ['Drogaria Venancio',18.29,'https://www.drogariavenancio.com.br/equilid-50mg-com-20-capsulas/p'],
    ['Pague Menos',16.82,'https://www.paguemenos.com.br/equilid-50mg-20-capsulas/p'],
  ]},
  amisulpride:{strength:'50 mg · comprimido · Socian',qty:20,offers:[
    ['Drogaria Venancio',126.59,'https://www.drogariavenancio.com.br/socian-50mg-com-20-comprimidos/p'],
    ['Pague Menos',130.99,'https://www.paguemenos.com.br/socian-50mg-comprimidos20-p/p'],
  ]},
  midazolam:{strength:'7,5 mg · comprimido · Dormonid',qty:30,offers:[
    ['Drogaria Venancio',61.99,'https://www.drogariavenancio.com.br/dormonid-75mg-com-30-comprimidos/p'],
    ['Drogal',63.39,'https://www.drogal.com.br/dormonid-75mg-30-comprimidos-revestidos/p'],
  ]},
  flurazepam:{strength:'30 mg · comprimido · Dalmadorm',qty:30,offers:[
    ['Drogaria Venancio',30.79,'https://www.drogariavenancio.com.br/dalmadorm-30mg-30com--b1-/p'],
    ['Pague Menos',31.99,'https://www.paguemenos.com.br/dalmadorm-30mg-rev-comprimidos30-p/p'],
  ]},
  clobazam:{strength:'10 mg · comprimido · Frisium',qty:20,offers:[
    ['Drogaria Globo',16.35,'https://www.drogariaglobo.com.br/frisium-10mg-20-comprimidos/p'],
    ['Pague Menos',20.79,'https://www.paguemenos.com.br/frisium-10mg-comprimidos20-p/p'],
  ]},
  ketamine:{strength:'50 mg/mL · ampola de 2 mL · escetamina Ketamin NP',qty:25,referenceUnit:'ampola',costNote:'Custo mensal e aplicação sob orçamento',offers:[
    ['Agille Medicamentos · preço para SP',289.87,'https://agillecorp.agillemed.com.br/produto/ketamin-np/p'],
    ['Hospitalar Distribuidora · à vista',501.97,'https://www.hospitalardistribuidora.com.br/ketamin-np-50mg-cristalia/p'],
  ]},
  esketamine:{strength:'28 mg/0,2 mL · dispositivo nasal · Spravato',qty:1,referenceUnit:'dispositivo',costNote:'Custo mensal e administração supervisionada sob orçamento',offers:[
    ['GH Farma',2647.82,'https://www.ghfarma.com.br/medicamentos-controlados/spravato-140mgml-1-frasco-spray-0-2ml-solucao-nasal'],
  ]},
  donanemab:{strength:'350 mg/20 mL · frasco · Kisunla',qty:1,referenceUnit:'frasco',costNote:'Custo mensal depende do esquema; infusão e exames à parte',offers:[
    ['4Bio',5794.68,'https://4bio.com.br/kisunla-inj-350mg-20ml-x1vial-bl'],
  ]},
};
for(const [id,quote] of Object.entries(additionalRetailPrices)) pricing[id]={...quote,observedAt:'21/11/2026'};

const retailPriceNotes = {
  doxepinLow:{label:'Manipulação sob orçamento',detail:'Sem cotação pública verificável para a formulação de 3 mg.',checkedAt:'21/11/2026',sources:[
    ['Relifarm · doxepina sob cotação para importação','https://relifarm.com.br/principio-ativo/doxepina'],
  ]},
  lecanemab:{label:'Custo mensal sob orçamento',detail:'Sem cotação de varejo comparável confirmada; depende do peso, esquema e centro de infusão.',checkedAt:'21/11/2026',sources:[
    ['CFF · acesso e estimativa de lançamento do lecanemabe','https://site.cff.org.br/noticia/Noticias-gerais/27/04/2026/medicamento-para-alzheimer-chega-ao-brasil-em-junho-com-foco-nas-fases-iniciais-da-doenca'],
  ]},
};

function retailPriceReference(p) {
  const mean=p.offers.reduce((sum,offer)=>sum+offer[1],0)/p.offers.length;
  return p.referenceUnit
    ? {amount:mean/p.qty,unit:p.referenceUnit,monthly:false}
    : {amount:mean*30/p.qty,unit:'mês',monthly:true};
}
