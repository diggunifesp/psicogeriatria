const assert=require('node:assert/strict');
const {readFileSync,existsSync}=require('node:fs');
const path=require('node:path');
const test=require('node:test');

const dist=path.join(__dirname,'../dist');
const html=readFileSync(path.join(dist,'index.html'),'utf8');
const css=readFileSync(path.join(dist,'style.css'),'utf8');

test('document head includes canonical, Open Graph, Twitter Card and local fonts',()=>{
  assert.match(html,/rel="canonical" href="https:\/\/psicogeri.com.br\/"/);
  assert.match(html,/property="og:title"/);
  assert.match(html,/property="og:description"/);
  assert.match(html,/property="og:type" content="website"/);
  assert.match(html,/property="og:url" content="https:\/\/psicogeri.com.br\/"/);
  assert.match(html,/property="og:image" content="https:\/\/psicogeri.com.br\/og-image.png"/);
  assert.match(html,/property="og:locale" content="pt_BR"/);
  assert.match(html,/name="twitter:card" content="summary_large_image"/);
  assert.match(html,/fonts\/dm-sans-latin.woff2/);
  assert.doesNotMatch(html,/fonts.googleapis.com/);
  assert.doesNotMatch(css,/@import url\('https:\/\/fonts.googleapis.com/);
});

test('header brand is PsicoGeriatria and the cenário hero uses the short clinical subtitle',()=>{
  assert.match(html,/class="brand"[^>]*>[\s\S]*?<span>Psico<span class="brand-accent">Geriatria<\/span><\/span>/);
  assert.doesNotMatch(html,/class="brand"[\s\S]*?<small>Apoio à decisão clínica<\/small>/);
  assert.match(html,/<h1>Decisão em Psicogeriatria<span>\.<\/span><\/h1><p>Ferramenta de apoio à decisão clínica<\/p>/);
  assert.doesNotMatch(html,/Ferramenta para médicos compararem opções/);
  assert.match(css,/\.brand\{[^}]*align-items:center/);
  assert.match(css,/\.brand span\{display:flex;align-items:center/);
  assert.doesNotMatch(css,/\.brand small/);
});

test('tab labels match page headings and the footer names the responsible physician',()=>{
  assert.match(html,/data-tab="cenario">Cenário</);
  assert.match(html,/<h1>Trocas<span>/);
  assert.match(html,/<h1>Desprescrição<span>/);
  assert.match(html,/<h1>Associações<span>/);
  assert.match(html,/<h1>Interações<span>/);
  assert.doesNotMatch(html,/Uso profissional · apoio à decisão/);
  assert.match(html,/Ferramenta destinada a médicos, como apoio à decisão/);
  assert.match(html,/Dr\. Matheus de Oliveira Barros/);
  assert.match(html,/CRM-SP 209\.408/);
  assert.match(html,/RQE Clínica Médica 144901/);
  assert.match(html,/dezembro de 2026/);
  assert.doesNotMatch(html,/Protótipo para revisão clínica/);
  assert.doesNotMatch(html,/Planejar psicofármacos/);
  assert.doesNotMatch(html,/O que associar/);
});

test('robots, sitemap and social preview image are published with the static site',()=>{
  const robots=readFileSync(path.join(dist,'robots.txt'),'utf8');
  const sitemap=readFileSync(path.join(dist,'sitemap.xml'),'utf8');
  assert.match(robots,/Sitemap: https:\/\/psicogeri.com.br\/sitemap.xml/);
  assert.match(sitemap,/<loc>https:\/\/psicogeri.com.br\/<\/loc>/);
  assert.equal(existsSync(path.join(dist,'og-image.png')),true);
});
