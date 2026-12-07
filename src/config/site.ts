/**
 * Dados centrais da empresa.
 * Altere aqui e o site inteiro se atualiza (cabeçalho, rodapé, contato,
 * políticas de privacidade, SEO, JSON-LD, sitemap e robots.txt).
 *
 * Os campos de cima são a base; os de baixo são montados a partir deles.
 */

// ---------- Base (edite estes) ----------
const marca = 'Castilho Tech';
const tagline = 'Soluções Digitais';
const cidade = 'Leopoldina';
const uf = 'MG';
const dominio = 'castilhotech.dev.br';

const whatsappNumero = '5532999669302';
const whatsappMensagem =
  'Olá! Vim pelo site da Castilho Tech e gostaria de um orçamento. Preciso de ajuda com: ';

// ---------- Montados a partir da base ----------
const url = `https://${dominio}`;
const cidadeUf = `${cidade}/${uf}`;

export const site = {
  marca,
  tagline,
  marcaCompleta: `${marca} · ${tagline}`,
  razaoSocial: 'Castilho Tech Soluções Digitais LTDA',
  cnpj: '68.552.491/0001-17',
  cidade,
  uf,
  cidadeUf,
  pais: 'BR',
  dominio,
  url,
  email: `contato@${dominio}`,

  /** Frase curta usada no rodapé e no texto alternativo da imagem de compartilhamento. */
  resumo: 'Sistemas, sites e automações sob medida para pequenas e médias empresas.',

  instagram: {
    usuario: '@castilho_digital',
    link: 'https://www.instagram.com/castilho_digital/',
  },

  whatsapp: {
    numero: whatsappNumero,
    exibicao: '(32) 99966-9302',
    telefoneInternacional: '+55 32 99966-9302',
    mensagem: whatsappMensagem,
    link: `https://wa.me/${whatsappNumero}?text=${encodeURIComponent(whatsappMensagem)}`,
  },

  cta: {
    principal: 'Solicite um orçamento',
  },

  seo: {
    /** Título da página inicial (aba do navegador e link no Google). Até ~60 caracteres. */
    tituloPadrao: `${marca} · Sistemas, sites e automações | ${cidadeUf}`,
    /** Descrição padrão no Google. Até ~155 caracteres. */
    descricaoPadrao: `Sistemas de gestão, sites e automações sob medida para pequenas e médias empresas. ${marca}, de ${cidadeUf}. Solicite um orçamento pelo WhatsApp.`,
    imagemOg: '/og-image.png',
    imagemOgAlt: `${marca} · ${tagline}: sistemas, sites e automações sob medida`,
  },
} as const;

/** Links âncora do menu principal (usados no cabeçalho e no rodapé). */
export const navegacao = [
  { rotulo: 'Soluções', href: '/#solucoes' },
  { rotulo: 'Produtos', href: '/#produtos' },
  { rotulo: 'Projetos', href: '/#projetos' },
  { rotulo: 'Como trabalhamos', href: '/#como-trabalhamos' },
  { rotulo: 'Contato', href: '/#contato' },
] as const;
