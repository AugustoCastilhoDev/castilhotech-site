# Site da Castilho Tech

Site institucional da **Castilho Tech Soluções Digitais**, publicado em
[castilhotech.dev.br](https://castilhotech.dev.br).

- Feito com [Astro](https://astro.build): o resultado é um site 100% estático
  (só HTML, CSS e imagens), rápido e barato de hospedar.
- Hospedado no **Cloudflare Pages**, que publica sozinho a cada `git push` na
  branch `main`.
- Sem banco de dados, sem formulário e sem cookies. Os contatos chegam pelo
  WhatsApp e por e-mail.

---

## 1. Rodar no computador

Precisa do [Node.js](https://nodejs.org) 22 ou mais novo (o arquivo `.nvmrc`
pede o 24).

```bash
npm install        # só na primeira vez (ou quando o package.json mudar)
npm run dev        # abre em http://localhost:4321 e atualiza ao salvar
```

Outros comandos:

| Comando           | O que faz                                                                 |
| ----------------- | ------------------------------------------------------------------------- |
| `npm run build`   | Confere os tipos, gera o site em `dist/` e calcula os hashes do CSP        |
| `npm run preview` | Mostra o conteúdo de `dist/` como ficará publicado                        |
| `npm run check`   | Só confere erros de tipo (ex.: nome de ícone errado)                      |
| `npm run og`      | Gera de novo a imagem de compartilhamento `public/og-image.png`           |

> O `npm run og` usa o Google Chrome instalado. Se ele estiver em outro lugar,
> rode com `CHROME_PATH="caminho/do/chrome.exe" npm run og`.

---

## 2. Onde editar cada coisa

Quase tudo que muda no dia a dia fica em **dois lugares**: `src/config/` e
`src/data/`. Não é preciso mexer nos componentes para trocar textos.

| O que mudar                                                    | Arquivo                       |
| -------------------------------------------------------------- | ----------------------------- |
| Nome, CNPJ, cidade, WhatsApp, mensagem do WhatsApp, e-mail, Instagram, título e descrição no Google, itens do menu | `src/config/site.ts` |
| Textos do topo (título, subtítulo, selos) e cabeçalhos de cada seção, chamada final | `src/data/textos.ts` |
| Cards de **Soluções**                                          | `src/data/solucoes.ts`        |
| Cards de **Produtos** (Invexa, Invexa Frete, Cotaí)            | `src/data/produtos.ts`        |
| **Projetos entregues**                                         | `src/data/projetos.ts`        |
| Passos de **Como trabalhamos**                                 | `src/data/passos.ts`          |
| **Por que a Castilho Tech** (texto de destaque e diferenciais) | `src/data/diferenciais.ts`    |
| **Perguntas frequentes**                                       | `src/data/perguntas.ts`       |
| Política de Privacidade do site / do Cotaí                     | `src/pages/privacidade.astro` / `src/pages/cotai/privacidade.astro` |
| Ícones disponíveis                                             | `src/components/icons.ts`     |
| Cores, fontes, espaçamentos                                    | `src/styles/tokens.css`       |

Cada arquivo de `src/data/` tem um comentário no topo explicando os campos.
A ordem dos itens na lista é a ordem em que aparecem no site.

**Regra de conteúdo:** o site só mostra informação confirmada. Nada de
depoimentos, números, clientes ou prêmios inventados, e nada de "nossa equipe"
ou "desenvolvemos": o texto fala da empresa na terceira pessoa ("a Castilho
Tech entrega...").

### Adicionar um projeto entregue

1. Coloque a imagem em `src/assets/projetos/` (ideal: 1200×900 px, JPG ou PNG).
   O site gera sozinho versões menores em AVIF e WebP.
2. Em `src/data/projetos.ts`, copie um bloco e preencha `categoria`, `titulo`,
   `descricao`, `imagem` (só o nome do arquivo), `alt` e, se houver, `link`.

Com um projeto, o card fica horizontal; com dois ou mais, vira uma grade.
Se a imagem não for encontrada, o card mostra um espaço reservado e o build
avisa no terminal.

### Trocar a tela de um produto

Coloque a captura em `src/assets/produtos/` e aponte o nome em `tela.arquivo`
no `src/data/produtos.ts`. Use `moldura: 'navegador'` para captura de
computador (proporção 16:10) e `'celular'` para captura vertical de celular.
Use só telas com dados de demonstração, nunca dados de clientes.

### Usar um ícone novo

Os ícones são SVG de traço em `src/components/icons.ts`. Para criar um, copie
uma entrada, dê um nome e cole só o miolo do SVG, ou seja, o que fica dentro
da tag `<svg>` (desenho em 24×24, só com traço). Bons pontos de partida:
[Lucide](https://lucide.dev) e [Tabler Icons](https://tabler.io/icons).
Se um arquivo de dados usar um nome que não existe, o `npm run build` acusa o
erro antes de publicar.

### Imagem de compartilhamento (WhatsApp, LinkedIn etc.)

A imagem 1200×630 que aparece ao compartilhar o link é gerada a partir de
`scripts/og-image.html`. Edite esse arquivo e rode `npm run og`.

---

## 3. Publicar no Cloudflare Pages (primeira vez)

### 3.1 Criar o projeto

1. No painel do Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Escolha o repositório `AugustoCastilhoDev/castilhotech-site`, branch `main`.
3. Configuração de build:
   - **Framework preset:** Astro
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Variável de ambiente:** `NODE_VERSION` = `24`
4. Salve e aguarde o primeiro build. O site fica no ar num endereço
   `*.pages.dev`. Esse endereço tem `noindex` (configurado no `_headers`), para
   o Google indexar só o domínio oficial.

### 3.2 Domínio próprio

1. No projeto do Pages: **Custom domains → Set up a custom domain**.
2. Adicione `castilhotech.dev.br`. Se o domínio já estiver no Cloudflare, o
   registro DNS é criado sozinho.
3. Adicione também `www.castilhotech.dev.br` (ele precisa existir no DNS, com
   o proxy laranja ligado, para o redirecionamento abaixo funcionar).

### 3.3 Redirecionar o www para o domínio sem www

O arquivo `_redirects` do Pages não diferencia `www` do domínio principal,
então isso é feito numa regra da zona:

1. No painel do domínio `castilhotech.dev.br`: **Rules → Redirect Rules →
   Create rule**.
2. **Quando:** `Hostname` *equals* `www.castilhotech.dev.br`.
3. **Então:** *Dynamic*, expressão
   `concat("https://castilhotech.dev.br", http.request.uri.path)`,
   código **301**, marque **Preserve query string**.
4. Teste: `https://www.castilhotech.dev.br/privacidade/` deve abrir
   `https://castilhotech.dev.br/privacidade/`.

### 3.4 Ligar o Web Analytics (obrigatório)

A Política de Privacidade diz que o site usa o **Cloudflare Web Analytics**
(estatística de visitas sem cookies). Ele precisa estar ligado para a política
continuar correta:

- No projeto do Pages: **Metrics → Web Analytics → Enable**.

O CSP do site já libera o script dele (`static.cloudflareinsights.com`).
Se um dia ele for desligado, ajuste o item da política que fala dele.

### 3.5 Conferir depois de publicar

- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) no domínio oficial:
      meta de 95+ no celular e no computador.
- [ ] Clicar em todos os botões de WhatsApp: a conversa abre com a mensagem pronta.
- [ ] `https://www.castilhotech.dev.br` redireciona para o domínio sem www.
- [ ] O console do navegador (F12) não mostra erros de *Content Security Policy*.
- [ ] [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results)
      reconhece a organização (dados estruturados).
- [ ] Colar o link no WhatsApp ou no
      [Post Inspector do LinkedIn](https://www.linkedin.com/post-inspector/)
      mostra a imagem de compartilhamento.
- [ ] No [Google Search Console](https://search.google.com/search-console),
      adicionar o domínio e enviar `https://castilhotech.dev.br/sitemap-index.xml`.
- [ ] Abrir `/cotai/privacidade/` e usar esse endereço na ficha da Google Play.

Depois disso, cada `git push` na `main` publica sozinho em cerca de um minuto.

---

## 4. Segurança e cabeçalhos (`public/_headers`)

O arquivo `public/_headers` define os cabeçalhos HTTP do Cloudflare:

- Proteções padrão (HSTS, `nosniff`, bloqueio de iframe, `Referrer-Policy`,
  `Permissions-Policy`).
- **Content Security Policy (CSP):** o navegador só executa scripts e estilos
  que o próprio site gerou. Os marcadores `{{CSP_SCRIPT}}` e `{{CSP_STYLE}}`
  são trocados pelos hashes certos no fim do `npm run build`
  (`scripts/csp.mjs`). Não edite os hashes à mão.
- Cache longo para os arquivos de `/_astro/` (os nomes mudam a cada versão) e
  cache médio para ícones e imagem de compartilhamento.

**Se for incluir algo de fora** (vídeo do YouTube, mapa, Google Fonts, chat,
pixel de anúncio), libere o endereço na linha do CSP, senão o navegador
bloqueia. Lembre também de atualizar a Política de Privacidade.

---

## 5. Estrutura de pastas

```
public/              arquivos copiados como estão (favicons, _headers, og-image, manifest)
scripts/             geração da imagem de compartilhamento e do CSP
src/
  assets/            imagens otimizadas no build (marca, topo, produtos, projetos)
  components/        cabeçalho, rodapé, botões, ícones
    home/            uma seção da página inicial por arquivo
  config/site.ts     dados da empresa
  data/              textos e listas da página inicial
  layouts/           estrutura das páginas (BaseLayout) e das políticas (LegalLayout)
  pages/             rotas: /, /privacidade/, /cotai/privacidade/, 404, robots.txt
  styles/            tokens (cores, fontes), estilos globais, fontes
```

O sitemap (`/sitemap-index.xml`) é gerado sozinho com todas as páginas.
O `robots.txt` aponta para ele usando o domínio de `src/config/site.ts`.

---

## 6. Pendências e ideias

- **Prazo médio de sites:** a pergunta "Quanto tempo leva?" diz que o prazo de
  sites e sistemas é definido na proposta. Se houver um prazo médio, atualize
  em `src/data/perguntas.ts`.
- **Cotaí em subdomínio próprio:** hoje o Cotaí está em `*.pages.dev`. Um
  endereço como `cotai.castilhotech.dev.br` passaria mais confiança (é só
  apontar um domínio personalizado no projeto do Cotaí e trocar a `url` em
  `src/data/produtos.ts`).
- **Cor do logo para fundo claro:** o degradê usa `#0E9F6E`, que não está na
  paleta oficial. Vale decidir no guia da marca.
- **Ilustração do topo:** gerada por IA em 07/12/2026, sem textos nem números.
  Para trocar, substitua `src/assets/hero/cena-hero.png` (proporção ~16:9,
  fundo escuro) e ajuste o texto alternativo em `src/data/textos.ts`.
