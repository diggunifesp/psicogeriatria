// Apresentações brasileiras relevantes para idosos e disfagia.
// Fontes: CMED/Anvisa (listas 2026), bulas vigentes e RENAME/REMUME quando aplicável.
// Gotas, solução, ODT, dispersível, sublingual e adesivo entram no filtro "Alternativa para disfagia".

const DYSPHAGIA_FILTER_KINDS = ['drops','solution','odt','dispersible','sublingual','patch'];

const dysphagiaKindLabels = {
  drops:'Gotas',
  solution:'Solução / suspensão / xarope oral',
  odt:'Comprimido orodispersível',
  dispersible:'Comprimido dispersível',
  sublingual:'Comprimido sublingual',
  patch:'Adesivo transdérmico',
  openCapsule:'Cápsula que pode ser aberta',
  sprinkle:'Cápsula com grânulos para espalhar',
  crushImmediate:'Comprimido de liberação imediata',
};

const dysphagiaProfiles = {
  sertraline:{
    forms:[],
    unavailable:'No Brasil, a sertralina está registrada em comprimidos revestidos. Não há gotas nem solução oral na CMED/Anvisa consultada.',
    handling:'Comprimidos de liberação imediata podem ser partidos se houver sulco e a bula permitir. Avalie deglutição e risco de aspiração antes de macerar.',
  },
  escitalopram:{
    forms:[
      {kind:'drops',label:'Gotas 20 mg/mL',detail:'Solução oral em gotas (ex.: Esc, Exodus, Reconter). Útil para titulação e disfagia.'},
      {kind:'odt',label:'Comprimido orodispersível 5–20 mg',detail:'Há apresentações orodispersíveis no mercado brasileiro.'},
    ],
    handling:'As gotas e o ODT são as vias preferenciais quando há disfagia. Confira a concentração do frasco antes de converter a dose.',
  },
  bupropion:{
    forms:[],
    doNotCrush:[{form:'Comprimido XL / liberação prolongada 150 e 300 mg',reason:'A formulação XL/SR não deve ser partida, mastigada ou macerada: a liberação prolongada se perde e o risco de convulsão aumenta.'}],
    handling:'Não há apresentação líquida usual. Se a deglutição estiver comprometida, reavalie a indicação em vez de macerar o XL.',
  },
  duloxetine:{
    forms:[{kind:'sprinkle',label:'Cápsula gastrorresistente 30 e 60 mg',detail:'Algumas bulas permitem abrir a cápsula e espalhar os grânulos em alimento pastoso, sem mastigar. Não macerar os grânulos.'}],
    doNotCrush:[{form:'Cápsula gastrorresistente',reason:'Não partir, mastigar nem macerar os grânulos: o revestimento entérico protege o fármaco e a mucosa.'}],
    handling:'Se a bula da marca permitir, os grânulos podem ser administrados com alimento pastoso. Confirme sempre a bula vigente.',
  },
  mirtazapine:{
    forms:[{kind:'odt',label:'Comprimido orodispersível 15, 30 e 45 mg',detail:'Remeron Soltab e genéricos/similares ODT. Dissolve na boca, sem necessidade de água.'}],
    handling:'O ODT é a apresentação de escolha na disfagia. O comprimido revestido convencional não substitui o orodispersível.',
  },
  fluoxetine:{
    forms:[
      {kind:'drops',label:'Gotas 20 mg/mL',detail:'Daforin e similares em solução oral. Cada mL equivale a 20 mg.'},
      {kind:'openCapsule',label:'Cápsula 10 e 20 mg',detail:'A cápsula de liberação imediata pode ser aberta e o conteúdo misturado a alimento pastoso, se a deglutição da cápsula inteira for difícil.'},
    ],
    handling:'Prefira as gotas quando houver disfagia. Não use cápsula de outra marca sem conferir se é de liberação imediata.',
  },
  citalopram:{
    forms:[],
    unavailable:'No Brasil, o citalopram está disponível em comprimidos revestidos de 20 e 40 mg. Não há gotas registradas; a alternativa líquida da mesma classe é o escitalopram em gotas.',
    handling:'O comprimido de 20 mg costuma ser sulcado. Não extrapole gotas de escitalopram como se fossem citalopram.',
  },
  risperidone:{
    forms:[{kind:'solution',label:'Solução oral 1 mg/mL',detail:'Risperdal e genéricos em solução oral com seringa dosadora. Permite doses fracionadas, como 0,25 mL.'}],
    unavailable:'Não há comprimido orodispersível de risperidona com registro ativo usual na CMED brasileira consultada. A via líquida disponível é a solução oral 1 mg/mL.',
    handling:'A solução oral é a apresentação de escolha na disfagia. Evite o injetável de depósito como substituto da via oral.',
  },
  quetiapine:{
    forms:[{kind:'solution',label:'Suspensão oral de liberação imediata 12,5 e 25 mg/mL',detail:'Quetipin SO / Atip: pó para suspensão oral. Útil quando o comprimido de liberação imediata não pode ser deglutido.'}],
    doNotCrush:[{form:'Comprimido XR / liberação prolongada',reason:'A quetiapina XR não deve ser partida nem macerada. Use a suspensão ou o comprimido de liberação imediata se a via oral sólida for inviável.'}],
    handling:'A suspensão é de liberação imediata. Não use a XR macerada como equivalente.',
  },
  trazodone:{
    forms:[],
    doNotCrush:[{form:'Comprimido retard / liberação prolongada 150 e 300 mg',reason:'Donaren Retard e formulações XR não devem ser partidos nem macerados.'}],
    handling:'O comprimido de liberação imediata de 50 mg costuma ser sulcado. Não há gotas de trazodona na CMED consultada.',
  },
  lithium:{
    forms:[],
    doNotCrush:[{form:'Comprimido CR / liberação prolongada 450 mg',reason:'Carbolitium CR e outras formulações de liberação controlada não devem ser partidas nem maceradas.'}],
    handling:'O comprimido simples de 300 mg é a apresentação de referência no SUS. Não há solução oral usual. Não macerar o CR.',
  },
  lamotrigine:{
    forms:[{kind:'dispersible',label:'Comprimido dispersível 25–200 mg',detail:'Há comprimidos dispersíveis que podem ser dissolvidos em pequena quantidade de água.'}],
    handling:'O dispersível é preferível na disfagia. Mantenha a titulação lenta, sobretudo com valproato.',
  },
  valproate:{
    forms:[
      {kind:'solution',label:'Xarope / solução oral 50 mg/mL de ácido valproico',detail:'Valproato de sódio em xarope ou solução oral, inclusive na RENAME.'},
      {kind:'openCapsule',label:'Cápsula de ácido valproico 250 mg',detail:'A cápsula de liberação imediata pode ser aberta quando a deglutição for difícil; não fracionar o conteúdo para obter dose menor sem orientação.'},
    ],
    doNotCrush:[
      {form:'Divalproato ER / liberação prolongada',reason:'Depakote ER e divalproato de liberação prolongada não devem ser partidos nem macerados.'},
      {form:'Comprimido com revestimento entérico / liberação retardada',reason:'Formulações gastrorresistentes ou de liberação retardada não devem ser maceradas.'},
    ],
    handling:'Na disfagia, prefira o xarope/solução. Confira a equivalência em ácido valproico ao trocar de sal ou formulação.',
  },
  clozapine:{
    forms:[],
    handling:'Há apenas comprimidos. Alguns comprimidos são sulcados; a maceração só deve ocorrer se a bula permitir e com proteção contra sedação e hipotensão. Não há ODT usual no Brasil.',
  },
  aripiprazole:{
    forms:[
      {kind:'solution',label:'Suspensão oral 1 mg/mL',detail:'Aquarela e similares, com seringa dosadora.'},
      {kind:'drops',label:'Suspensão oral em gotas 20 mg/mL',detail:'Apresentação em gotas disponível em algumas marcas (ex.: Arpejo).'},
      {kind:'odt',label:'Comprimido orodispersível 10–30 mg',detail:'Kavium ODT, Aristab ODT, Harip ODT.'},
    ],
    handling:'Suspensão, gotas e ODT cobrem a disfagia. Confira a concentração antes de converter gotas em mg.',
  },
  lemborexant:{
    forms:[],
    handling:'Comprimidos revestidos. Não há apresentação líquida. Engolir inteiro, salvo orientação diversa da bula.',
  },
  melatonin:{
    forms:[],
    handling:'Produtos e concentrações variam. Não há padrão único de gotas medicamentosas; confirme o produto e se pode ser disperso.',
  },
  fluvoxamine:{
    forms:[],
    handling:'Comprimidos. Não há gotas usuais no Brasil. Confira se o comprimido é sulcado antes de partir.',
  },
  paroxetine:{
    forms:[],
    unavailable:'No Brasil, a paroxetina está em comprimidos revestidos ou de liberação modificada. Não há gotas registradas na CMED consultada.',
    doNotCrush:[{form:'Comprimido de liberação modificada 12,5 e 25 mg',reason:'Paxil CR / Pondera XR e similares de liberação modificada não devem ser partidos nem macerados.'}],
    handling:'O comprimido de liberação imediata pode ser partido se sulcado. Não macerar a forma CR/XR.',
  },
  venlafaxine:{
    forms:[],
    doNotCrush:[{form:'Cápsula XR / liberação prolongada',reason:'A venlafaxina XR não deve ser partida, mastigada nem macerada. Algumas bulas permitem abrir a cápsula e espalhar os grânulos sem mastigar; isso não autoriza macerar.'}],
    handling:'Há comprimidos de liberação imediata em algumas marcas, distintos da XR. Não substitua XR macerada pela dose da forma imediata sem recálculo.',
  },
  desvenlafaxine:{
    forms:[],
    doNotCrush:[{form:'Comprimido de liberação prolongada 50 e 100 mg',reason:'A desvenlafaxina de liberação prolongada não deve ser partida, mastigada nem macerada.'}],
    handling:'Não há apresentação líquida. Se a deglutição for inviável, reavalie a escolha do antidepressivo.',
  },
  vortioxetine:{
    forms:[],
    handling:'Comprimidos revestidos. Não há gotas usuais. Confira a bula antes de partir.',
  },
  agomelatine:{
    forms:[],
    handling:'Comprimidos. Não há apresentação líquida usual.',
  },
  vilazodone:{
    forms:[],
    handling:'Comprimidos. Administrar com alimento, conforme bula. Sem gotas usuais no Brasil.',
  },
  amitriptyline:{
    forms:[],
    handling:'Comprimidos. Alguns são sulcados. Não há gotas usuais. Evite macerar sem necessidade pela carga anticolinérgica e pelo risco de erro de dose.',
  },
  nortriptyline:{
    forms:[{kind:'openCapsule',label:'Cápsula 10–75 mg',detail:'A cápsula de liberação imediata pode ser aberta e o conteúdo administrado com alimento pastoso quando a deglutição da cápsula for difícil.'}],
    handling:'Prefira abrir a cápsula a improvisar solução. Não há gotas usuais.',
  },
  imipramine:{
    forms:[],
    handling:'Comprimidos. Sem apresentação líquida usual no catálogo brasileiro consultado.',
  },
  clomipramine:{
    forms:[],
    doNotCrush:[{form:'Comprimido de liberação prolongada 75 mg',reason:'A forma de liberação prolongada não deve ser partida nem macerada.'}],
    handling:'Há comprimidos de liberação imediata. Não macerar a forma retard.',
  },
  tranylcypromine:{
    forms:[],
    handling:'Comprimidos. Sem gotas usuais. A restrição alimentar e as interações permanecem independentemente da via.',
  },
  buspirone:{
    forms:[],
    handling:'Comprimidos. Sem apresentação líquida usual.',
  },
  pregabalin:{
    forms:[
      {kind:'solution',label:'Solução oral',detail:'Há solução oral de pregabalina no mercado brasileiro.'},
      {kind:'openCapsule',label:'Cápsula',detail:'A cápsula de liberação imediata pode ser aberta se a deglutição for difícil, conforme bula.'},
    ],
    handling:'A solução oral é a via preferencial na disfagia. Ajuste pela função renal.',
  },
  gabapentin:{
    forms:[{kind:'openCapsule',label:'Cápsula 300 e 400 mg',detail:'A cápsula pode ser aberta e o conteúdo misturado a alimento pastoso quando necessário.'}],
    handling:'Não há solução oral usual nas apresentações CMED mais comuns. A cápsula aberta exige cuidado com a dose.',
  },
  brexpiprazole:{
    forms:[],
    handling:'Comprimidos. Sem ODT ou gotas usuais no Brasil.',
  },
  olanzapine:{
    forms:[{kind:'odt',label:'Comprimido orodispersível 5 e 10 mg',detail:'Zyprexa orodispersível consta na CMED. Confirme disponibilidade local; o registro precisa ser conferido na Anvisa.'}],
    handling:'O ODT é a alternativa na disfagia. O comprimido convencional não é orodispersível.',
  },
  haloperidol:{
    forms:[{kind:'drops',label:'Gotas / solução oral 2 mg/mL',detail:'Haloperidol gotas 2 mg/mL (0,1 mg/gota). Amplamente disponível, inclusive no SUS.'}],
    handling:'As gotas permitem titulação fina no idoso. Reserve o injetável para situações em que a via oral é impossível.',
  },
  lurasidone:{
    forms:[],
    handling:'Comprimidos. Administrar com refeição de pelo menos 350 kcal. Sem apresentação líquida usual.',
  },
  ziprasidone:{
    forms:[],
    handling:'Cápsulas. Em geral devem ser deglutidas inteiras, com alimento. Sem gotas usuais.',
  },
  paliperidone:{
    forms:[],
    doNotCrush:[{form:'Comprimido de liberação prolongada / OROS',reason:'Invega oral é de liberação prolongada e não deve ser partido nem macerado. O invólucro pode aparecer nas fezes.'}],
    handling:'Não há solução oral. O depósito injetável não é substituto automático da via oral na disfagia.',
  },
  carbamazepine:{
    forms:[{kind:'solution',label:'Suspensão oral 20 mg/mL',detail:'Suspensão 2%, componente básico da RENAME. Agitar antes de usar.'}],
    doNotCrush:[{form:'Comprimido CR / liberação prolongada',reason:'Tegretol CR e carbamazepina de liberação prolongada não devem ser partidos nem macerados.'}],
    handling:'A suspensão é a via de escolha na disfagia. Não use a suspensão como se fosse bioequivalente miligrama a miligrama ao CR sem revisão.',
  },
  oxcarbazepine:{
    forms:[{kind:'solution',label:'Suspensão oral 60 mg/mL',detail:'Suspensão oral disponível no Brasil, útil quando o comprimido não pode ser deglutido.'}],
    handling:'Agite a suspensão e use o dosador. Monitore sódio após início ou troca de formulação.',
  },
  clonazepam:{
    forms:[
      {kind:'drops',label:'Gotas 2,5 mg/mL',detail:'Rivotril gotas: 0,1 mg/gota. Não fornece exatamente 0,25 mg em número inteiro de gotas.'},
      {kind:'sublingual',label:'Comprimido sublingual 0,25 mg',detail:'Apresentação sublingual útil quando a deglutição está limitada.'},
    ],
    handling:'Gotas e sublingual cobrem a disfagia. Confira a equivalência gota–mg na bula.',
  },
  diazepam:{
    forms:[],
    handling:'No Brasil, o uso ambulatorial é em comprimidos. Não há gotas usuais; o injetável é hospitalar.',
  },
  lorazepam:{
    forms:[],
    handling:'Comprimidos. Sem gotas usuais. Alguns comprimidos podem ser partidos se sulcados.',
  },
  alprazolam:{
    forms:[{kind:'sublingual',label:'Comprimido sublingual 0,5 mg',detail:'Há apresentação sublingual no mercado brasileiro.'}],
    unavailable:'Não há gotas de alprazolam na CMED consultada. A alternativa à deglutição do comprimido convencional é o sublingual, quando disponível.',
    doNotCrush:[{form:'Comprimido XR / liberação prolongada',reason:'Frontal XR e alprazolam de liberação prolongada não devem ser partidos nem macerados.'}],
    handling:'O sublingual dispensa deglutição do comprimido. Não macerar a forma XR.',
  },
  bromazepam:{
    forms:[{kind:'drops',label:'Gotas 2,5 mg/mL',detail:'Há bromazepam em gotas no mercado brasileiro.'}],
    doNotCrush:[{form:'Cápsula de liberação prolongada',reason:'A cápsula de liberação prolongada não deve ser aberta nem macerada.'}],
    handling:'As gotas são a via preferencial na disfagia. Não abrir a cápsula LP.',
  },
  zolpidem:{
    forms:[
      {kind:'drops',label:'Gotas 10 mg/mL',detail:'Patz GTS e similares.'},
      {kind:'odt',label:'Comprimido orodispersível 5 mg',detail:'Nuit Flash e genéricos ODT.'},
      {kind:'sublingual',label:'Comprimido sublingual 5 e 10 mg',detail:'Diversas marcas SL.'},
    ],
    doNotCrush:[{form:'Comprimido de liberação prolongada 6,25 e 12,5 mg',reason:'A forma CR/XR não deve ser partida nem macerada.'}],
    handling:'Gotas, ODT e sublingual evitam a deglutição do comprimido. Uso excepcional em idosos.',
  },
  zopiclone:{
    forms:[],
    handling:'Comprimidos. Sem gotas usuais.',
  },
  eszopiclone:{
    forms:[],
    handling:'Comprimidos. A bula de algumas marcas orienta manter o comprimido inteiro.',
  },
  chlorpromazine:{
    forms:[{kind:'drops',label:'Gotas / solução oral 40 mg/mL (4%)',detail:'Clorpromazina gotas, presente na RENAME e em REMUMEs.'}],
    handling:'As gotas são a apresentação de escolha na disfagia. Proteja da luz conforme a bula.',
  },
  levomepromazine:{
    forms:[{kind:'drops',label:'Gotas 40 mg/mL',detail:'Neozine gotas: 1 mg/gota.'}],
    handling:'As gotas permitem doses baixas no idoso. Atenção à sedação e à hipotensão.',
  },
  sulpiride:{
    forms:[{kind:'openCapsule',label:'Cápsula 50 mg',detail:'A cápsula de liberação imediata pode ser aberta se a deglutição for difícil.'}],
    handling:'Há também comprimido de 200 mg. Sem gotas usuais.',
  },
  amisulpride:{
    forms:[],
    handling:'Comprimidos. Sem apresentação líquida usual.',
  },
  midazolam:{
    forms:[{kind:'solution',label:'Solução oral 2 mg/mL',detail:'Há solução oral de midazolam; o uso em idosos exige cautela extrema pela sedação e depressão respiratória.'}],
    handling:'A solução oral não torna o midazolam apropriado como hipnótico de rotina no idoso.',
  },
  flurazepam:{
    forms:[],
    handling:'Comprimidos. Sem gotas usuais. Uso pouco adequado em idosos.',
  },
  clobazam:{
    forms:[],
    handling:'Comprimidos. Sem gotas usuais no catálogo consultado.',
  },
  ketamine:{
    forms:[],
    handling:'Uso injetável supervisionado. Não se aplica à deglutição oral domiciliar.',
  },
  esketamine:{
    forms:[],
    handling:'Spray nasal de uso supervisionado. Não depende de deglutição, mas exige protocolo próprio.',
  },
  methylphenidate:{
    forms:[],
    doNotCrush:[
      {form:'Comprimido de liberação prolongada / Concerta',reason:'O sistema OROS não deve ser partido nem macerado.'},
      {form:'Cápsula de liberação prolongada / Ritalina LA',reason:'Não macerar. Algumas bulas permitem abrir a cápsula LA e espalhar os grânulos sem mastigar; confirme a marca.'},
    ],
    handling:'O comprimido de 10 mg de liberação imediata pode ser partido se sulcado. Não macerar as formas LA/Concerta.',
  },
  rivastigmine:{
    forms:[
      {kind:'solution',label:'Solução oral 2 mg/mL',detail:'Exelon e genéricos em solução oral com seringa dosadora.'},
      {kind:'patch',label:'Adesivo transdérmico 4,6 / 9,5 / 13,3 mg/24 h',detail:'Via transdérmica, útil quando a via oral é limitada ou há intolerância gastrointestinal.'},
      {kind:'openCapsule',label:'Cápsula 1,5–6 mg',detail:'A cápsula pode ser aberta e o conteúdo misturado a alimento, conforme bula, se a deglutição for difícil.'},
    ],
    handling:'Solução e adesivo são as alternativas centrais na disfagia. Retire o adesivo anterior ao aplicar o novo.',
  },
  donepezil:{
    forms:[{kind:'odt',label:'Comprimido orodispersível 5 e 10 mg',detail:'Epéz ODT, registrado na Anvisa.'}],
    handling:'O ODT é a apresentação de escolha na disfagia. O comprimido revestido convencional não é orodispersível.',
  },
  galantamine:{
    forms:[],
    doNotCrush:[{form:'Cápsula de liberação prolongada 8, 16 e 24 mg',reason:'A galantamina brasileira usual é de liberação prolongada. Não abrir, mastigar nem macerar a cápsula, salvo orientação expressa da bula da marca.'}],
    handling:'Não há solução oral usual. Se a cápsula LP não puder ser deglutida, reavalie a classe ou a via, em vez de macerar.',
  },
  pramipexole:{
    forms:[],
    doNotCrush:[{form:'Comprimido de liberação prolongada',reason:'A forma de liberação prolongada não deve ser partida nem macerada.'}],
    handling:'O comprimido de liberação imediata pode ser partido se sulcado. Sem gotas usuais.',
  },
  doxepinLow:{
    forms:[],
    handling:'No Brasil, doses baixas em geral dependem de manipulação. Confirme a forma farmacêutica da farmácia.',
  },
  ferrous:{
    forms:[{kind:'solution',label:'Líquido oral de sulfato ferroso',detail:'Há apresentação líquida, útil quando o comprimido causa intolerância ou a deglutição está limitada.'}],
    handling:'Confira os mg de ferro elementar. O líquido pode manchar dentes; diluir e usar canudo se apropriado.',
  },
  memantine:{
    forms:[
      {kind:'solution',label:'Solução oral / gotas 10 mg/mL',detail:'Alois 10 mg/mL e outras gotas (ex.: Zider 20 mg/mL).'},
      {kind:'odt',label:'Comprimido orodispersível 5–20 mg',detail:'Moriale ODT.'},
    ],
    handling:'Gotas e ODT cobrem a disfagia. Confira a concentração das gotas antes de converter.',
  },
  donanemab:{
    forms:[],
    handling:'Infusão intravenosa supervisionada. Não se aplica à deglutição.',
  },
  lecanemab:{
    forms:[],
    handling:'Infusão intravenosa supervisionada. Não se aplica à deglutição.',
  },
  modafinil:{
    forms:[],
    doNotCrush:[{form:'Comprimido',reason:'A bula de Stavigile orienta engolir inteiro: não partir, abrir ou mastigar.'}],
    handling:'Sem apresentação líquida. Não macerar.',
  },
  lisdexamfetamine:{
    forms:[{kind:'openCapsule',label:'Cápsula',detail:'A bula permite abrir e ingerir todo o conteúdo imediatamente, sem fracionar para obter dose menor.'}],
    handling:'Abrir a cápsula só é aceitável se todo o conteúdo for administrado de uma vez.',
  },
};

function dysphagiaEscape(value) {
  return String(value).replace(/[&<>"']/g,(c)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function dysphagiaProfile(id) {
  return dysphagiaProfiles[id] ?? {forms:[],handling:'Confira a bula da apresentação escolhida antes de partir, abrir ou macerar.'};
}

function dysphagiaFriendly(id) {
  return (dysphagiaProfile(id).forms??[]).some(form=>DYSPHAGIA_FILTER_KINDS.includes(form.kind));
}

function dysphagiaFriendlyIds() {
  return Object.keys(dysphagiaProfiles).filter(dysphagiaFriendly);
}

function dysphagiaHasDoNotCrush(id) {
  return (dysphagiaProfile(id).doNotCrush??[]).length>0;
}

function dysphagiaSheetHTML(id) {
  const profile=dysphagiaProfile(id);
  const forms=profile.forms??[];
  const crush=profile.doNotCrush??[];
  const tags=forms.filter(form=>DYSPHAGIA_FILTER_KINDS.includes(form.kind)).map(form=>`<span class="dysphagia-tag">${dysphagiaEscape(dysphagiaKindLabels[form.kind]??form.kind)}</span>`).join('');
  const formList=forms.length
    ? `<ul class="dysphagia-forms">${forms.map(form=>`<li><strong>${dysphagiaEscape(form.label)}.</strong> ${dysphagiaEscape(form.detail)}</li>`).join('')}</ul>`
    : '<p>Não há gotas, solução oral, orodispersível, sublingual ou adesivo cadastrados para este fármaco no Brasil.</p>';
  const crushBlock=crush.length
    ? `<aside class="clinical-alert is-high" role="alert"><span class="severity-badge">Não partir / não macerar</span><ul>${crush.map(item=>`<li><strong>${dysphagiaEscape(item.form)}.</strong> ${dysphagiaEscape(item.reason)}</li>`).join('')}</ul></aside>`
    : '';
  return `<section class="dysphagia-block" aria-labelledby="dysphagia-title-${dysphagiaEscape(id)}">
    <h3 id="dysphagia-title-${dysphagiaEscape(id)}">Apresentações e disfagia</h3>
    ${tags?`<p class="dysphagia-tags">${tags}</p>`:''}
    ${formList}
    ${profile.unavailable?`<p class="hint">${dysphagiaEscape(profile.unavailable)}</p>`:''}
    ${crushBlock}
    <p>${dysphagiaEscape(profile.handling??'')}</p>
    <p class="hint">Confira estoque local, bula vigente e avaliação fonoaudiológica da deglutição. A existência da apresentação não substitui essa avaliação.</p>
  </section>`;
}
