const psychiatrienetDetailBase = 'https://www.psychiatrienet.nl/switchdetail/';

// Endereços conferidos nas células das três tabelas em 17/11/2026.
const psychiatrienetAntidepressants = [
  'agomelatine','amitriptyline','bupropion','citalopram','clomipramine',
  'duloxetine','escitalopram','fluoxetine','fluvoxamine','imipramine',
  'mirtazapine','nortriptyline','paroxetine','sertraline','tranylcypromine',
  'trazodone','venlafaxine','vortioxetine',
];

const psychiatrienetAntipsychotics = {
  amisulpride:'amisulpride', aripiprazole:'partial-agonist', brexpiprazole:'partial-agonist',
  clozapine:'clozapine', haloperidol:'haloperidol', lurasidone:'lurasidone',
  olanzapine:'olanzapine', paliperidone:'paliperidone', quetiapine:'quetiapine',
  risperidone:'risperidone', sulpiride:'sulpiride', ziprasidone:'rest-ap',
};
const psychiatrienetAntipsychoticGroups = {
  aripiprazole:'Agonista parcial', brexpiprazole:'Agonista parcial', ziprasidone:'Demais antipsicóticos',
};

const psychiatrienetMood = {
  lithium:'lithium', valproate:'valproic-acid', lamotrigine:'lamotrigine',
  carbamazepine:'carbamazepine', gabapentin:'gabapentin', topiramate:'topiramate',
  aripiprazole:'aripiprazole', olanzapine:'olanzapine',
  quetiapine:'quetiapine', risperidone:'risperidone', ziprasidone:'ziprasidone',
};

function psychiatrienetDetail(mode,operation,from,to) {
  if(mode==='antidepressant') {
    // A célula de suspensão da vortioxetina aponta para /stop (404).
    // A página do medicamento existe em /stop-vortioxetine.
    if(operation==='stop') return psychiatrienetAntidepressants.includes(from)?'stop-'+from:null;
    if(operation==='switch') {
      const origin=from==='desvenlafaxine'?'venlafaxine':from;
      const destination=to==='desvenlafaxine'?'venlafaxine':to;
      if(origin!==destination && psychiatrienetAntidepressants.includes(origin) && psychiatrienetAntidepressants.includes(destination)) {
        return origin+'-'+destination;
      }
    }
    return null;
  }
  if(operation!=='switch') return null;
  const slugs = mode==='antipsychotic'?psychiatrienetAntipsychotics:mode==='mood'?psychiatrienetMood:null;
  if(!slugs || !Object.hasOwn(slugs,from) || !Object.hasOwn(slugs,to)) return null;
  return (mode==='mood'?'combining-':'')+slugs[from]+'-'+slugs[to];
}

const guideAction = (tone,title,items) => ({tone,title,items});
const reviewNov17 = (actions,cautions=[],kind='info') => ({reviewedOn:'17/11/2026',actions,cautions,kind});

// Revisões de suspensão.
const psychiatrienetReviews = {
  'stop-agomelatine':reviewNov17([
    guideAction('stop','Suspensão direta',['Dia 1 · A fonte permite interromper a agomelatina sem desmame prévio.']),
  ]),
  'stop-fluoxetine':reviewNov17([
    guideAction('down','Reduzir antes de suspender',[
      'Em doses acima de 20 mg/dia, a referência orienta reduzir até 20 mg/dia antes da suspensão.',
      'Para quem usa 40 mg/dia, o roteiro descrito reduz para 20 mg/dia no dia 1 e suspende no dia 15.',
    ]),
  ]),
  'stop-duloxetine':reviewNov17([
    guideAction('down','Reduzir em etapas',[
      'Dia 1 · O roteiro da fonte parte de uma redução para 60 mg/dia.',
      'Dia 8 · Reduzir para 30 mg/dia.',
      'Dia 29 ou depois · Suspender.',
    ]),
  ],['Confira a dose em uso antes de aplicar essa sequência.']),
};

// A preferência por redução lenta após manutenção prolongada foi conferida em cada página Stop abaixo.
const reviewedLongTermStops = [
  'amitriptyline','bupropion','citalopram','clomipramine','escitalopram',
  'fluvoxamine','imipramine','mirtazapine','nortriptyline','paroxetine',
  'sertraline','tranylcypromine','trazodone','venlafaxine','vortioxetine',
];
for(const id of reviewedLongTermStops) {
  psychiatrienetReviews['stop-'+id]=reviewNov17([
    guideAction('down','Reduzir após manutenção prolongada',[
      'A referência prefere redução gradual de cerca de 25% a cada 4 a 6 semanas.',
      'Confira as apresentações disponíveis para viabilizar as doses menores.',
    ]),
  ],['A página original descreve também uma opção mais rápida, com maior risco de retirada.']);
}
