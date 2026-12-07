/**
 * Produtos próprios da Castilho Tech (seção "Nossos produtos").
 * Textos conferidos nos sites oficiais de cada produto em 07/12/2026.
 * `selo` é opcional (ex.: "Em breve na Google Play").
 */
export interface Produto {
  nome: string;
  slogan: string;
  descricao: string;
  publico: string;
  url: string;
  selo?: string;
}

export const produtos: Produto[] = [
  {
    nome: 'Invexa',
    slogan: 'Sistema de gestão para pequenas empresas',
    descricao:
      'Reúne vendas com ponto de venda, estoque, financeiro, ordens de compra e relatórios em um só sistema. Funciona no navegador do computador, tablet ou celular, sem instalar nada.',
    publico:
      'Lojas de varejo, prestadores de serviço, alimentação e delivery, moda, distribuidores e assistências técnicas.',
    url: 'https://invexa-app.com.br',
  },
  {
    nome: 'Invexa Frete',
    slogan: 'Gestão completa para transportadoras',
    descricao:
      'Controla viagens do cadastro ao acerto financeiro, custo da frota, documentos fiscais e resultado gerencial, com um portal para o motorista lançar tudo pelo celular.',
    publico: 'Transportadoras de todos os portes.',
    url: 'https://invexafrete.com.br',
  },
  {
    nome: 'Cotaí',
    slogan: 'Orçamento pronto em 1 minuto',
    descricao:
      'Cria orçamentos profissionais em PDF direto no celular, prontos para enviar pelo WhatsApp. Gratuito na web; no app Android, recursos extras opcionais com o Cotaí Pro. Funciona offline e os dados ficam só no aparelho.',
    publico:
      'Pequenos negócios e profissionais autônomos, como eletricistas, oficinas, lojas e prestadores de serviço.',
    url: 'https://cotai-orcamentos.pages.dev',
    selo: 'Na web · Em breve na Google Play',
  },
];
