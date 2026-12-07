/** Seção "Por que a Castilho Tech": texto de destaque e os três diferenciais. */
import type { IconName } from '../components/icons';

export interface Diferencial {
  icone: IconName;
  titulo: string;
  texto: string;
}

/** Parágrafos do card de destaque. O trecho entre ** ** fica em negrito. */
export const destaque = [
  'A Castilho Tech nasceu de **mais de 10 anos de vivência em rotinas administrativas, financeiras e fiscais de indústrias**. Por isso, cada projeto começa pelo funcionamento da empresa: como o pedido vira nota, como o dinheiro entra e sai e onde o tempo se perde.',
  'O resultado são soluções que fazem sentido para quem usa, porque nascem de quem já viveu essa rotina por dentro.',
];

export const diferenciais: Diferencial[] = [
  {
    icone: 'handshake',
    titulo: 'Atendimento direto',
    texto:
      'Você fala com quem conhece o seu projeto, do primeiro contato ao suporte, sem intermediários.',
  },
  {
    icone: 'target',
    titulo: 'Soluções sob medida',
    texto:
      'Nada de pacote pronto que obriga a empresa a mudar a rotina. A tecnologia se adapta ao seu processo.',
  },
  {
    icone: 'support',
    titulo: 'Suporte após a entrega',
    texto:
      'Todo projeto tem 30 dias de suporte para dúvidas e ajustes, e nos serviços por assinatura o suporte está incluído.',
  },
];
