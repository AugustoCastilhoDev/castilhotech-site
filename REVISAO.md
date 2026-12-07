# Revisão do site — Castilho Tech

Revisão feita em 07/12/2026 por cinco subagentes, só leitura (nenhum arquivo do site foi alterado):
**Brand Guardian** (BG), **UI Designer** (UI), **Proposal Strategist** (PS), **Frontend Developer** (FE) e **Code Reviewer** (CR).
Achados iguais vindos de agentes diferentes foram unidos e citam todos os agentes. Itens marcados com **[CONFIRMAR]** dependem de uma informação real que só o dono tem.

> **Status (07/12/2026):** A1 a A11 aplicados. Respostas do dono usadas: orçamento gratuito; prazos de 3 a 7 dias (portfólio) e de 7 a 15 dias (landing page), sites e sistemas conforme a proposta, com início imediato; suporte de 30 dias por projeto (incluído nas assinaturas); produtos ainda sem clientes ativos; Cotaí gratuito na web. Junto com o A11 foi aplicado o preload das fontes (parte do M5), que zerou o CLS do hero.
>
> **Status (07/12/2026, 2ª rodada):** M1 a M24 e B1 a B16 aplicados, seguindo as recomendações de conflito C1 a C8. O dono confirmou que atende outras cidades: entrou na FAQ e no JSON-LD (`areaServed: Brasil`). B7 e B8 são só informativos (sem código). B16 e o redirecionamento www → domínio ficam para o README da Fase 4. No mesmo passo, a pedido do dono, o visual ficou mais tecnológico: home toda em tons escuros (alternando `#070B14` e `#0D1422`), fundo em grade, rótulos numerados, cards com cantoneiras e painel estilo terminal no hero. Isso substitui a alternância escuro/claro do briefing na home; as páginas de política continuam com texto em fundo claro.
>
> **Status (07/12/2026, Fase 4):** B16 e o redirecionamento www → domínio estão documentados no README (seção 3). Revisão final: axe sem violações nas 4 páginas em 360/768/1280, com o CSP real aplicado; foco preso no menu aberto; Lighthouse local com 100 em acessibilidade, boas práticas e SEO e CLS 0 (desempenho oscila nesta máquina; medir no PageSpeed após o deploy).

Medições do FE (Lighthouse 13, sobre o `dist/` atual): home no celular 99 / 100 / 100 / 100; home no desktop **94** / 100 / 100 / 100; `/privacidade/` no celular 98 / 100 / 100 / 100. Nenhum texto ficou abaixo de 4,5:1 de contraste (o pior par foi 6,48:1). Não há rolagem horizontal em 360, 768 ou 1280 px.

---

## Resumo geral

1. Há **dois defeitos de layout reais**: o menu do celular abre cortado e esconde os links e o botão de orçamento (verificado: o painel tem 80 px de altura), e o card de Projetos corta o texto entre 768 e ~860 px.
2. A **marca** está bem aplicada (favicons idênticos ao kit, paleta e fontes certas), mas a tagline do logo fica ilegível no cabeçalho, o `logo.png` do Google some sobre fundo branco e há cores soltas fora dos tokens.
3. O **texto** é correto, mas genérico no topo: o diferencial dos 10 anos aparece só na 6ª seção, as objeções do cliente (preço, prazo, suporte, atendimento à distância) não são respondidas e o Cotaí é chamado só de "Gratuito".
4. A parte **técnica** está perto da meta. Faltam o `_headers`, a versão do Node fixada para o build no Cloudflare e um ajuste no script do cabeçalho para o desktop chegar a 95+.
5. O **código** está organizado, mas alguns pontos quebram em silêncio quando o dono editar os dados (grid de Soluções preso a 5 cards, nome de ícone ou de imagem errado). Isso pede travas simples e o `astro check`.

---

## Conflitos entre agentes (e com o brief)

| # | Assunto | Posições | Recomendação |
|---|---|---|---|
| C1 | Fonte mono | FE sugere trocar JetBrains Mono pela fonte mono do sistema (economia de ~40 KB); BG lembra que ela faz parte da identidade definida no brief. | **Manter JetBrains Mono.** O celular já está em 99. Para ganhar peso, use preload e só os subsets latin (M5). |
| C2 | Logo do cabeçalho | BG: subir para 44 px ou criar uma variante compacta sem tagline (com aprovação do dono); UI: 40 px ou versão sem a linha "Soluções Digitais". | Pedir ao dono uma **variante horizontal compacta oficial** (sem tagline) para o cabeçalho. Até lá, subir para 44 px e o cabeçalho para 72 px (A4). |
| C3 | Título e botão secundário do hero | PS quer trocar o título e o botão "Conheça nossos produtos" por "Veja o que a Castilho Tech resolve". O brief pede título "sobre resolver problemas do negócio com tecnologia" e o botão "Conheça nossos produtos". | **Manter o botão** como no brief. **Trocar o título** por uma versão mais concreta que ainda fale em resolver problemas (A6). O dono decide. |
| C4 | Card "Suporte após a entrega" | PS sugere trocar por "Preço combinado antes de começar"; o brief pede o suporte como ponto de "Por que a Castilho Tech". | **Manter o suporte** (é do brief) e responder preço na seção de perguntas (A9). |
| C5 | Menu | PS e UI sugerem incluir "Projetos" (e "Dúvidas", se houver FAQ); o brief lista 4 links. | Incluir "Projetos". Ficam 5 links e ainda cabem no desktop. Precisa do OK do dono (M17). |
| C6 | Título da seção Projetos | PS: singular ("Projeto entregue") enquanto houver um card; UI e CR: preparar a seção para crescer. | **Manter o título no plural** ("Projetos entregues" / "Trabalhos feitos para clientes") e trocar só o lead, que hoje diz "alguns dos trabalhos" (M21). |
| C7 | Terceiro card de Contato | PS e BG: trocar "Sede da Castilho Tech" por "Atendimento on-line para todo o Brasil" [CONFIRMAR]; UI: trocar a cidade pelo Instagram, que é clicável. | **Trocar o card pelo Instagram** (clicável e sem afirmação a confirmar) e deixar a cidade no rodapé. Se o dono confirmar o atendimento à distância, a frase entra na FAQ (M18). |
| C8 | `/404` e mono | BG: o "404" em mono grande fere o papel da fonte; UI: o degradê no "404" é excesso. | Os dois juntos: Space Grotesk em verde sólido (M10). |

---

## Prioridade alta

**A1. Menu do celular abre cortado: só aparece "Soluções" e o botão de orçamento fica inacessível.** (UI; verificado na consolidação: painel com 80 px de altura, botão a 409 px do topo)
- Onde: `src/components/Header.astro`, `.site-header` (com `backdrop-filter`) e `.site-nav` (`position: fixed; top: var(--header-h); bottom: 0`).
- Problema: o `backdrop-filter` faz o cabeçalho virar a referência dos filhos com `position: fixed`, então o painel se mede pelo cabeçalho (68 px), não pela tela. Na Fase 1 isso passou despercebido porque o hero escuro escondia o corte.
- Sugestão: levar o fundo e o desfoque para um `::before` e dar altura explícita ao painel.
  ```css
  .site-header { background: none; }
  .site-header::before { content: ''; position: absolute; inset: 0; z-index: -1;
    background: rgb(7 11 20 / 0.92); backdrop-filter: saturate(140%) blur(10px);
    -webkit-backdrop-filter: saturate(140%) blur(10px); }
  .site-nav { bottom: auto; height: calc(100dvh - var(--header-h)); }
  ```

**A2. Card único de Projetos corta título e descrição entre 768 e ~860 px.** (UI, FE)
- Onde: `src/components/home/Projetos.astro`, `.projetos--unico .projeto { grid-template-columns: 1fr 1fr }` somado a `overflow: hidden`.
- Problema: a imagem de 1200 px empurra a coluna da mídia. Em 768 px a coluna de texto fica com ~160 px úteis e o `overflow: hidden` esconde o excesso ("Radiológi…").
- Sugestão: `grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr)` e card horizontal só a partir de `64rem`. Entre 48 e 64rem, empilhar com `max-width: 40rem; margin-inline: auto`.

**A3. Botões secundários parecem texto solto: a borda não tem contraste.** (UI)
- Onde: `src/styles/global.css`, `.theme-dark .btn--secondary` / `.theme-light .btn--secondary` (borda `#1e2a40` sobre `#070b14` ≈ 1,4:1; `#dfe4ec` sobre branco ≈ 1,3:1).
- Problema: fica abaixo dos 3:1 exigidos para componentes (WCAG 1.4.11). Afeta "Conheça nossos produtos", "Conhecer" e "Voltar para a página inicial".
- Sugestão: `.theme-dark .btn--secondary { border-color: rgb(238 242 247 / 0.28) }`, `.theme-light .btn--secondary { border-color: #9aa5b6 }` e hover com fundo leve azul.

**A4. Tagline "Soluções Digitais" do logo fica ilegível no cabeçalho e no rodapé.** (BG, UI; ver C2)
- Onde: `Header.astro` (`.site-header__logo img { height: 34px }`) e `Footer.astro` (`height: 40px`).
- Problema: as letras da tagline ficam com ~5 a 6 px de altura e viram um risco verde.
- Sugestão: rodapé com 56 px; cabeçalho com uma variante compacta oficial sem tagline (pedir ao dono). Até lá, 44 px com o cabeçalho em 72 px (`--header-h: 4.5rem`). Registrar no guia da marca: "horizontal com tagline: mínimo de 56 px na tela".

**A5. `logo.png` usado pelo Google é a versão para fundo escuro, transparente: "Castilho" some sobre branco.** (BG)
- Onde: `public/logo.png` (referenciado no JSON-LD em `src/pages/index.astro`).
- Sugestão: trocar por `castilho-tech-marca/1-logo-horizontal/png/horizontal-fundo-claro.png`, ou por uma peça quadrada com fundo sólido (`4-redes-sociais/avatar-instagram-1080.png`), que o Google prefere.

**A6. Título do hero é genérico e o maior diferencial só aparece na 6ª seção.** (PS; ver C3)
- Onde: `src/components/home/Hero.astro`.
- Problema: "Tecnologia que resolve os problemas reais do seu negócio." serve para qualquer agência. O eyebrow repete o subtítulo ("Para pequenas e médias empresas").
- Sugestão (escolher uma):
  - Título: "Sua empresa organizada, com menos retrabalho e mais tempo para vender."
  - Título: "Sistemas e sites feitos por quem conhece a rotina de uma empresa por dentro."
  - Eyebrow: "Mais de 10 anos de rotina administrativa e fiscal de indústrias"
  - Subtítulo: "A Castilho Tech desenvolve sistemas de gestão, sites e automações sob medida para pequenas e médias empresas. Primeiro entende como o seu negócio funciona; depois entrega a solução que a sua equipe vai usar."

**A7. A frase dos "mais de 10 anos" pode parecer que a empresa tem 10 anos.** (PS)
- Onde: `src/components/home/PorQue.astro`.
- Problema: o CNPJ é recente. Quem consultar pode achar que é exagero. Além disso, "do outro lado do balcão" lembra comércio, não o administrativo de indústria.
- Sugestão: "A Castilho Tech nasceu de **mais de 10 anos de vivência em rotinas administrativas, financeiras e fiscais de indústrias**. Por isso, cada projeto começa pelo funcionamento da empresa…" e "…porque nascem de quem já viveu essa rotina por dentro."

**A8. O Cotaí é chamado só de "Gratuito", mas tem o Cotaí Pro pago.** (PS)
- Onde: `src/data/produtos.ts`.
- Sugestão: descrição "Gratuito para usar, com recursos extras opcionais no Cotaí Pro. Funciona offline e os dados ficam só no aparelho." e selo "Na web · Em breve na Google Play" (hoje o selo faz parecer que o produto ainda não existe). **[CONFIRMAR]** se a versão web continua 100% gratuita.

**A9. Nenhuma objeção típica do dono de PME é respondida.** (PS)
- Onde: não existe a seção. Criar `src/components/home/Perguntas.astro` entre "Por que" e a Chamada final.
- Perguntas e respostas propostas (as marcadas dependem do dono):
  - **Quanto custa?** "Depende do que a sua empresa precisa. Depois da conversa inicial, você recebe uma proposta por escrito com o que será feito, o prazo e o valor, antes de qualquer compromisso." **[CONFIRMAR]** se o orçamento é gratuito.
  - **Quanto tempo leva?** "O prazo é definido na proposta, conforme o tamanho do projeto." **[CONFIRMAR]** prazos médios por tipo.
  - **Não entendo de tecnologia. Vai ser complicado?** "Não. A proposta é escrita em linguagem simples, você acompanha cada etapa e quem vai usar recebe treinamento na entrega."
  - **E se der problema depois da entrega?** "A Castilho Tech oferece suporte depois da entrega para dúvidas e ajustes." **[CONFIRMAR]** período e o que está incluído.
  - **Atendem empresas de fora de Leopoldina?** **[CONFIRMAR]** "Sim. O atendimento é feito pelo WhatsApp e por chamada de vídeo, para empresas de qualquer cidade."
  - **Minha empresa é pequena. Faz sentido?** "Faz. A Castilho Tech trabalha com pequenas e médias empresas e também tem produtos prontos, como o Invexa e o Cotaí, para quem quer começar com algo mais simples."

**A10. Build no Cloudflare pode falhar: a versão do Node não está fixada.** (CR)
- Onde: `package.json` (sem `engines`) e falta de `.nvmrc`. O Astro 7.4 exige Node >= 22.23.4; a imagem padrão do Pages pode usar outra versão.
- Sugestão: `"engines": { "node": ">=22.23.4" }` no `package.json` e um arquivo `.nvmrc` com `24` (ou a variável `NODE_VERSION=24` no painel).

**A11. Lighthouse desktop em 94 (meta 95+) por reflow forçado no script do cabeçalho.** (FE)
- Onde: `Header.astro`, `onScroll(); window.addEventListener('scroll', …)`.
- Problema: ler `scrollY` logo após mexer em classes durante a carga força o cálculo de layout (145 ms de reflow, TBT 200 ms no desktop).
- Sugestão: trocar por um sentinela observado com `IntersectionObserver` (sem ler layout). Como alternativa mínima, `requestAnimationFrame(onScroll)`.

---

## Prioridade média

**M1. Grid de Soluções só funciona com exatamente 5 cards; em 2 colunas sobra um card órfão.** (CR, UI) — `Solucoes.astro`. Trocar os `nth-child(4)/(5)` por regras que valem para qualquer quantidade (`:nth-child(3n+1):nth-last-child(2)` etc., código no relatório do CR) e, entre 40 e 64rem, `.solucao:last-child:nth-child(odd) { grid-column: 1 / -1 }`.

**M2. Nome de ícone errado nos dados falha em silêncio; não há verificação de tipos.** (CR) — `Icon.astro` e `src/data/solucoes.ts`. Mover o mapa para `src/components/icons.ts` com `export type IconName`, tipar `Solucao.icone: IconName`, lançar erro claro se o ícone não existir e adicionar `@astrojs/check` + `typescript` com `"build": "astro check && astro build"`.

**M3. Domínio escrito em 3 lugares.** (CR) — `astro.config.mjs`, `src/config/site.ts` e `public/robots.txt`. Importar `site.url` no `astro.config.mjs` e gerar o robots por `src/pages/robots.txt.ts`.

**M4. Com o menu do celular aberto, o Tab vai para os links escondidos atrás dele.** (FE, CR) — `Header.astro`, `setOpen`. Aplicar `inert` em `main`, `footer` e no skip link enquanto o menu estiver aberto.

**M5. Fontes pesam ~85% da página; o CSS traz `@font-face` de cirílico, grego e vietnamita sem uso; o H1 não tem preload.** (FE, CR; ver C1) — `BaseLayout.astro`. Preload de Space Grotesk e Inter latin, e um `fonts.css` próprio só com os subsets latin. Manter a JetBrains Mono.

**M6. Falta `public/_headers` e o redirecionamento www → raiz.** (FE) — Criar o `_headers` com cabeçalhos de segurança, `Cache-Control: immutable` em `/_astro/*`, cache médio em `/projetos/*`, favicons e OG, e `X-Robots-Tag: noindex` em `https://:project.pages.dev/*`. A CSP precisa liberar `static.cloudflareinsights.com` e `cloudflareinsights.com` (Web Analytics) e o hash do script inline, que muda com A11; publicar primeiro como `Content-Security-Policy-Report-Only`. O www → raiz se faz por Redirect Rule na zona do Cloudflare (o `_redirects` não casa por host). Já previsto na Fase 4.

**M7. Dois arquivos CSS bloqueiam a renderização (~150 a 270 ms no celular).** (FE) — `astro.config.mjs`: `build: { format: 'directory', inlineStylesheets: 'always' }`.

**M8. Imagem do portfólio em JPG de 158 KB, sem formatos modernos nem `srcset`; imagem com nome errado falha em silêncio.** (FE, CR) — Mover para `src/assets/projetos/` e usar `<Picture formats={['avif','webp']} widths={[400,640,960,1200]}>` com `import.meta.glob` no lugar de `fs.existsSync` + `process.cwd()`. Mínimo: exportar um WebP de ~60 KB e avisar no build quando a imagem não existir.

**M9. Cores fora da paleta espalhadas pelo código, sem token.** (BG, CR, UI) — `#5cf0bd` e `#0b6a4b` (hovers em `global.css`), `#2b3b58` e `rgb(46 230 166 / 0.4)` (`Produtos.astro`), `#9aa5b6` (`Projetos.astro`), `#ffffff` (`Solucoes.astro`), `#2d3748` (texto das políticas em `LegalLayout.astro`) e `rgb(7 11 20 / 0.92)` (`Header.astro`). Derivar com `color-mix()` das cores da marca e criar tokens. Usar `--c-text-on-light` no texto das políticas. Comentar no `tokens.css` os neutros de apoio (`#121b2d`, `#1e2a40`, `#f4f6fa`, `#dfe4ec`, `#a7b1c2`) e oficializá-los no guia da marca.

**M10. Degradê da marca em excesso, e "404" em mono grande.** (BG, UI; ver C8) — Reservar o degradê para o logo e a borda da Chamada final. Usar verde sólido nos checks do hero (`rgb(46 230 166 / 0.12)` de fundo, `--c-green` no ícone), nos números 01–04 de "Como trabalhamos" e no "404", este em Space Grotesk 600.

**M11. Painel do hero com cara de desenvolvedor e ocupando uma tela em 768 px.** (BG, PS, UI) — `Hero.astro`. Tirar os três pontinhos, trocar `resultado.do.cliente` por "O que muda na sua empresa", trocar o 3º item por "Mais contatos de clientes pelo site e pelo WhatsApp" e esconder o painel abaixo de `60rem`.

**M12. Parte dos textos editáveis está no meio dos componentes.** (CR) — Passos, diferenciais, itens do hero e os eyebrow/título/lead das seções estão em `.astro`. Criar `src/data/passos.ts`, `diferenciais.ts`, `hero.ts` (ou um `textos.ts`) e calcular `marcaCompleta`, `cidadeUf`, `url` e um `resumo` em `site.ts` a partir dos campos base.

**M13. Estilos repetidos entre componentes.** (CR) — O rótulo mono aparece 7 vezes (com espaçamento variando entre 0.06em e 0.08em), `list-style: none; padding: 0` em ~9 listas e o bloco de card em 6 componentes. Criar `.rotulo`, `ul[role='list']` e `.card` em `global.css`.

**M14. Cards de Produtos: nome do mesmo tamanho do título da seção, selo que desalinha o Cotaí e título com jargão.** (UI, PS) — `.produto__nome { font-size: var(--fs-xl) }`. Levar o selo para a base do card, ao lado do botão. Trocar "Software próprio, publicado e funcionando" por "Produtos próprios, prontos para usar" (ou "…em uso por empresas reais", **[CONFIRMAR]** se há clientes ativos). Lead novo: "Além dos projetos sob medida, a Castilho Tech desenvolve e mantém os próprios produtos. Se um deles resolve o seu caso, você começa na hora. Se precisa de algo diferente, a solução é feita sob medida com a mesma base."

**M15. Em "Por que", a coluna da direita fica desalinhada.** (UI; ver C4) — `PorQue.astro`. Levar eyebrow + h2 para um cabeçalho de largura total acima do grid e remover o `margin-top` fixo da lista. Com isso o card e os pontos começam na mesma linha.

**M16. O cabeçalho fica cinza sobre as seções claras.** (UI) — `Header.astro`. Opacidade de 0.97 ou fundo sólido `var(--c-bg-dark)`.

**M17. O menu não tem "Projetos" nem indica a seção atual.** (PS, UI; ver C5) — `src/config/site.ts`. Acrescentar `{ rotulo: 'Projetos', href: '/#projetos' }` e, opcionalmente, o estado ativo com `IntersectionObserver` + `aria-current`.

**M18. Em Contato, o WhatsApp não se destaca e o card de cidade imita um link.** (UI, BG, PS; ver C7) — `Contato.astro`. Destacar o card do WhatsApp com borda de acento, trocar o card de cidade pelo Instagram e aplicar `text-wrap: balance` no lead.

**M19. Soluções: textos que descrevem a entrega e não o ganho, e seção muito longa no celular (~2.500 px).** (PS, UI) — `src/data/solucoes.ts` com os textos novos do PS (ex.: Sistemas: "…Você sabe quanto vendeu, o que tem em estoque e quanto sobra no caixa, sem caçar informação."; Sites: "Um site que mostra com clareza o que a sua empresa faz e transforma quem visita em contato no seu WhatsApp."). Em `Solucoes.astro`, até `40rem`, ícone na linha do título e padding menor.

**M20. Nenhum CTA entre o hero e a chamada final.** (PS) — Colocar `<WhatsAppButton />` no fim de Soluções ("Não achou exatamente o que precisa? Conte o seu caso.") e de Como trabalhamos ("O primeiro passo é uma conversa."). **[CONFIRMAR]** se pode usar "sem compromisso".

**M21. Projetos: lead inflado com um card só, seção sem CTA e sem tratar lista vazia ou crescimento.** (PS, UI, CR; ver C6) — Lead: "Um exemplo real do que a Castilho Tech entrega." Descrição do card: "…A Ultra-Leo passou a ter um material único para enviar pelo WhatsApp, publicar nas redes sociais e imprimir em gráfica." Grid com `repeat(auto-fit, minmax(min(100%, 20rem), 1fr))`, CTA "Quer algo parecido para a sua empresa?" + botão, e esconder a seção se `projetos` estiver vazio.

**M22. Título e descrição da home no Google dizem pouco.** (PS, FE) — `src/config/site.ts`. Título: "Castilho Tech · Sistemas, sites e automações | Leopoldina/MG". Descrição: "Sistemas de gestão, sites e automações sob medida para pequenas e médias empresas. Castilho Tech, de Leopoldina/MG. Solicite um orçamento pelo WhatsApp."

**M23. "Como trabalhamos": passos 3 e 4 vagos e título do passo 3 quebrando mal.** (PS, UI) — Passo 3: "Você acompanha cada etapa" / "O projeto avança em partes. Você vê, testa e pede ajustes antes da versão final, sem esperar meses para saber como vai ficar." `.passo__titulo { text-wrap: wrap; min-height: 2.3em }`.

**M24. Título da chamada final genérico.** (PS) — `ChamadaFinal.astro`. "O que está tomando o tempo da sua empresa hoje?" / "Conte pelo WhatsApp. A Castilho Tech mostra o que dá para resolver com tecnologia, em quanto tempo e quanto custa, em uma proposta por escrito."

---

## Prioridade baixa

**B1. Mensagem pré-preenchida do WhatsApp não qualifica o pedido.** (PS) — "Olá! Vim pelo site da Castilho Tech e gostaria de um orçamento. Preciso de ajuda com: " (sem colchetes).

**B2. Frase da imagem OG descreve, mas não promete.** (PS) — "Sistemas, sites e automações sob medida para a sua empresa trabalhar organizada." e depois `npm run og`.

**B3. Tom alterna entre primeira e terceira pessoa.** (BG) — `privacidade.astro`: "recebemos" → "a Castilho Tech recebe". Opcional: eyebrow "Produtos próprios". O botão "Conheça nossos produtos" segue o brief.

**B4. Links do menu mudam de fonte conforme a tela** (Space Grotesk no celular, Inter no desktop). (BG) — Usar Inter nos dois.

**B5. Cores dos ícones variam na mesma seção.** (BG) — Regra "ícone = verde de acento, azul = link": `.ponto__icon { color: var(--c-accent) }`.

**B6. Favicon `.ico` com `sizes="32x32"` pode tomar o lugar do SVG; ícones 192/512 sem manifest.** (BG, FE) — `sizes="any"` e criar `public/site.webmanifest` com os dois ícones e `#070B14`.

**B7. Cotaí num domínio genérico (`*.pages.dev`).** (BG) — Futuro: `cotai.castilhotech.dev.br`.

**B8. O degradê do logo para fundo claro usa `#0E9F6E`, fora da paleta informada.** (BG) — Informativo: decidir no guia da marca. Não mexer só no site.

**B9. Rodapé: itens duplicados, alvos de toque de 40 px e rótulo do `nav` diferente do título.** (UI, FE) — Remover a "Política de Privacidade" duplicada e a cidade repetida na linha do CNPJ, usar `min-height: 44px` e `aria-labelledby` apontando para o h2 "Navegação".

**B10. 404: botão secundário antes do principal, `og:url` de `/404/` e `100vh`.** (UI, FE, CR) — WhatsApp primeiro, omitir `og:url` quando `noindex` e usar `min-height: 100svh` depois do `100vh` (também em `global.css`).

**B11. Páginas de privacidade terminam sem saída.** (UI) — Link "← Voltar para a página inicial" no fim do `LegalLayout`.

**B12. Hover do menu no desktop sutil e linha entre os passos quase invisível.** (UI) — Sublinhado verde no hover; linha com `rgb(46 230 166 / 0.35)` ou removida.

**B13. JSON-LD e metadados de compartilhamento.** (CR, FE) — Escapar `<` no `set:html` do JSON-LD, usar `@graph` com `@id`, `areaServed` e um nó `WebSite`, adicionar `twitter:image:alt` e só emitir `og:image:width/height/type` para a imagem padrão.

**B14. Pequenos ajustes de manutenção.** (CR) — `try/finally` em `scripts/gerar-og.mjs`; remover os comentários "compensa o respiro" sobre `margin-left: 0`; remover `export type Site`, que não é usado; juntar as duas regras de `.produto__publico`; usar `logo.width/height` do import em vez de 410×97 escrito à mão.

**B15. Barra final e sitemap.** (CR, FE) — `trailingSlash: 'always'` e `lastmod` no sitemap.

**B16. Confirmar o Cloudflare Web Analytics antes de publicar.** (CR) — A política diz que o site usa a ferramenta. Ela precisa estar ligada no painel do Pages (injeção automática), senão a política fica imprecisa. Entra no passo a passo do README.

---

*Para aprovar, responda com os números (ex.: "A1–A5, A10, M1, M4, B9"). Os itens com [CONFIRMAR] precisam da informação real antes de entrar no site.*
