# PsicoGeriatria

Código-fonte do site [psicogeri.com.br](https://psicogeri.com.br), mantido por Matheus Barros.

A versão Mark II mantém o catálogo de 69 medicamentos e amplia 30 fichas com aplicações clínicas, perfis de dose ou monitorização, seguimento e referências. O site também inclui cenários clínicos, radares qualitativos, acesso ao SUS, cotações de preços, trocas, desprescrição, associações, interações, a aba Escalas com ACB, GDS-15, PHQ-9, CAM e NPI-Q, o verificador de interações com 2–3+ fármacos e os guias de desprescrição gradual em idosos. As fichas descrevem apresentações brasileiras úteis na disfagia, um plano prático de exames e ECG e alertas graves com condutas agudas, sem acrescentar aba à navegação de oito itens.

## Executar localmente

O site usa HTML, CSS e JavaScript, sem dependências de instalação ou etapa de compilação.

Com Python 3 instalado, na raiz do repositório:

```sh
python3 -m http.server 8000 --directory dist
```

Abra <http://localhost:8000>. Em ambientes que usam `python` como nome do executável, substitua `python3` por `python`.

## Testes

Com Node.js 20 ou superior:

```sh
node --test
```

O conjunto atual contém testes de cenários, exclusões de segurança, associações, transições, radares, preços, a integração dos perfis clínicos, a consistência das regras compartilhadas, o estado compartilhável da URL, o resumo clínico, o contexto entre abas, o PWA offline, as escalas clínicas da Entrega 2, o verificador de interações, os guias de desprescrição da Entrega 3, a navegação em oito abas, a limpeza da aba Trocas, apresentações para disfagia, monitoramento prático, condutas agudas e os metadados de publicação. Esses testes verificam o comportamento programado; não constituem validação clínica independente.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `dist/index.html` | Estrutura e carregamento do site |
| `dist/fonts/` e `dist/fonts.css` | Fontes locais Instrument Serif e DM Sans |
| `dist/robots.txt`, `dist/sitemap.xml` e `dist/og-image.png` | Indexação e prévia de compartilhamento |
| `dist/app.js` | Interface, catálogo e navegação |
| `dist/scenario-state.js` | Estado compartilhável, resumo clínico e contexto entre abas |
| `dist/scales-data.js`, `dist/scales.js` e `dist/scales.css` | Calculadora ACB e escalas GDS-15, PHQ-9, CAM e NPI-Q |
| `dist/interactions-data.js`, `dist/interactions.js`, `dist/deprescribing-data.js`, `dist/deprescribing.js` e `dist/entrega3.css` | Aba Interações com verificador de 2–3+ fármacos e aba Desprescrição com guias de redução gradual |
| `dist/manifest.webmanifest`, `dist/sw.js` e ícones PNG | Instalação e uso offline |
| `dist/clinical*.js` | Cenários e regras de segurança |
| `dist/clinical-profiles-data.js` | Conteúdo das 30 fichas ampliadas do Mark II |
| `dist/clinical-profiles.js` e `.css` | Interface dos perfis e aplicações adicionais |
| `dist/radar.js` | Radares qualitativos |
| `dist/dosing.js`, `presentations.js` e `dose-controls.js` | Doses, apresentações e conversões |
| `dist/dysphagia.js`, `practical-monitoring.js`, `acute-alerts-data.js`, `acute-alerts.js` e `clinical-upgrade.css` | Disfagia, monitoramento prático e condutas em situações graves |
| `dist/associations.js`, `transitions.js` e `switch-guide.js` | Associações e transições |
| `dist/retail-prices.js` | Referências de preços e datas de consulta |
| `tests/` | Testes automatizados |
| `.openai/hosting.json` | Identidade e configuração da publicação existente em Sites |
| `backups/` | Histórico original e instruções de restauração |

## Publicação

Qualquer hospedagem estática pode servir os arquivos de `dist/`. A página de entrada é `dist/index.html`; mantenha os arquivos vizinhos e seus nomes.

Um push ou merge em `main` executa automaticamente `node --test` e, se os testes passarem, publica o conteúdo de `dist/` no GitHub Pages para [psicogeri.com.br](https://psicogeri.com.br). O fluxo está em `.github/workflows/deploy-pages.yml`. O arquivo `dist/CNAME` registra o domínio personalizado, e `dist/.nojekyll` faz o GitHub Pages servir os arquivos estáticos sem processamento Jekyll. No repositório, a origem do GitHub Pages deve estar definida como GitHub Actions, e o domínio personalizado deve estar configurado nas opções de Pages.

A publicação anterior usava o projeto existente em Sites, cuja identidade permanece em `.openai/hosting.json`. Preserve esse arquivo se ainda for necessário atualizar o mesmo Site.

## Histórico e restauração

O backup inicial corresponde à publicação Mark II, versão 38 do site, de 20/12/2026. O arquivo em `backups/` guarda os 38 commits do repositório original, incluindo o Mark I. Consulte [as instruções de restauração](backups/README.md).

## Conteúdo clínico e fontes

As fontes ficam nas fichas e na aba Evidências. Os perfis ampliados utilizam o Stahl, 8ª edição (2024), e referências complementares identificadas por medicamento. Os livros e PDFs de referência não são distribuídos neste repositório.

Faixas de dose descrevem adultos ou estudos específicos e não substituem doses iniciais geriátricas, avaliação individual ou bula vigente. A janela do lítio apresenta concentração sérica, em mmol/L. Os radares são qualitativos e independentes do seletor de dose. Preços e critérios de acesso dependem das datas e fontes indicadas.
