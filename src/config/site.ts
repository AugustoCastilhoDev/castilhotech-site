/**
 * Dados centrais da empresa.
 * Altere aqui e o site inteiro se atualiza (cabeçalho, rodapé, contato,
 * políticas de privacidade, SEO e JSON-LD).
 */

const whatsappNumero = '5532999669302';
const whatsappMensagem = 'Olá! Vim pelo site e gostaria de um orçamento.';

export const site = {
  marca: 'Castilho Tech',
  marcaCompleta: 'Castilho Tech · Soluções Digitais',
  tagline: 'Soluções Digitais',
  razaoSocial: 'Castilho Tech Soluções Digitais LTDA',
  cnpj: '68.552.491/0001-17',
  cidade: 'Leopoldina',
  uf: 'MG',
  cidadeUf: 'Leopoldina/MG',
  pais: 'BR',
  url: 'https://castilhotech.dev.br',
  email: 'contato@castilhotech.dev.br',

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
    tituloPadrao: 'Castilho Tech · Soluções Digitais',
    descricaoPadrao:
      'A Castilho Tech cria sistemas de gestão, sites e automações sob medida para pequenas e médias empresas organizarem a gestão, economizarem tempo e venderem mais.',
    imagemOg: '/og-image.png',
  },
} as const;

/** Links âncora do menu principal (usados no cabeçalho e no rodapé). */
export const navegacao = [
  { rotulo: 'Soluções', href: '/#solucoes' },
  { rotulo: 'Produtos', href: '/#produtos' },
  { rotulo: 'Como trabalhamos', href: '/#como-trabalhamos' },
  { rotulo: 'Contato', href: '/#contato' },
] as const;

export type Site = typeof site;
