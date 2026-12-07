/**
 * Cards da seção "Soluções".
 * `dor`: o problema que o cliente reconhece. `solucao`: o que a Castilho Tech entrega.
 * `icone`: um dos nomes definidos em src/components/Icon.astro.
 */
export const solucoes = [
  {
    titulo: 'Sistemas de gestão sob medida',
    icone: 'dashboard',
    dor: 'Informação espalhada em planilhas, cadernos e mensagens.',
    solucao:
      'Um sistema feito para a rotina da sua empresa, com vendas, estoque, financeiro e relatórios em um só lugar.',
  },
  {
    titulo: 'Sites institucionais e landing pages',
    icone: 'browser',
    dor: 'Clientes procuram sua empresa na internet e não encontram nada que passe confiança.',
    solucao:
      'Um site rápido e profissional, que apresenta o que você faz e leva o visitante direto para o seu WhatsApp.',
  },
  {
    titulo: 'Automações e integrações',
    icone: 'automation',
    dor: 'Horas perdidas copiando dados, conferindo pagamentos e repetindo as mesmas respostas.',
    solucao:
      'Tarefas repetitivas viram processos automáticos, conectando WhatsApp, planilhas, Pix e e-mail.',
  },
  {
    titulo: 'Aplicativos web e mobile',
    icone: 'devices',
    dor: 'Equipe e clientes precisam resolver as coisas pelo celular, longe do escritório.',
    solucao:
      'Aplicativos simples de usar, que funcionam no navegador ou instalados no celular.',
  },
  {
    titulo: 'Materiais digitais',
    icone: 'document',
    dor: 'A empresa é apresentada com fotos soltas e textos improvisados no WhatsApp.',
    solucao:
      'Portfólio institucional, catálogo de produtos ou serviços e apresentações em PDF, com a identidade visual da sua empresa, prontos para enviar no WhatsApp e publicar nas redes.',
  },
] as const;
