/**
 * Cards da seção "Soluções". A grade se ajusta a qualquer quantidade de cards.
 * `dor`: o problema que o cliente reconhece. `solucao`: o que ele ganha.
 * `icone`: um dos nomes de src/components/icons.ts (o build avisa se errar).
 */
import type { IconName } from '../components/icons';

export interface Solucao {
  titulo: string;
  icone: IconName;
  dor: string;
  solucao: string;
}

export const solucoes: Solucao[] = [
  {
    titulo: 'Sistemas de gestão sob medida',
    icone: 'dashboard',
    dor: 'Informação espalhada em planilhas, cadernos e mensagens.',
    solucao:
      'Um sistema feito para a rotina da sua empresa, com vendas, estoque, financeiro e relatórios em um só lugar. Você sabe quanto vendeu, o que tem em estoque e quanto sobra no caixa, sem caçar informação.',
  },
  {
    titulo: 'Sites institucionais e landing pages',
    icone: 'browser',
    dor: 'Clientes procuram sua empresa na internet e não encontram nada que passe confiança.',
    solucao:
      'Um site que mostra com clareza o que a sua empresa faz e transforma quem visita em contato no seu WhatsApp.',
  },
  {
    titulo: 'Automações e integrações',
    icone: 'automation',
    dor: 'Horas perdidas copiando dados, conferindo pagamentos e repetindo as mesmas respostas.',
    solucao:
      'Tarefas repetitivas passam a ser feitas sozinhas, conectando WhatsApp, planilhas, Pix e e-mail. Sua equipe deixa de copiar dados e confere menos.',
  },
  {
    titulo: 'Aplicativos web e mobile',
    icone: 'devices',
    dor: 'Equipe e clientes precisam resolver as coisas pelo celular, longe do escritório.',
    solucao:
      'Aplicativos simples, no navegador ou instalados no celular, para a equipe e os clientes resolverem tudo de onde estiverem, sem depender do escritório.',
  },
  {
    titulo: 'Materiais digitais',
    icone: 'document',
    dor: 'A empresa é apresentada com fotos soltas e textos improvisados no WhatsApp.',
    solucao:
      'Portfólio institucional, catálogo de produtos ou serviços e apresentações em PDF, com a identidade visual da sua empresa, prontos para enviar no WhatsApp e publicar nas redes. Exemplo: o portfólio da Clínica Radiológica Ultra-Leo.',
  },
];
