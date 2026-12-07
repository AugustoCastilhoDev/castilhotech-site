/** Passos da seção "Como trabalhamos", na ordem em que acontecem. */
import type { IconName } from '../components/icons';

export interface Passo {
  icone: IconName;
  titulo: string;
  texto: string;
}

export const passos: Passo[] = [
  {
    icone: 'chat',
    titulo: 'Conversa inicial',
    texto:
      'Você conta como a empresa funciona hoje e o que está tomando tempo. O objetivo é entender o problema antes de falar em solução.',
  },
  {
    icone: 'document',
    titulo: 'Proposta clara',
    texto:
      'Você recebe por escrito o que será feito, o prazo e o valor, em linguagem simples e sem termos técnicos.',
  },
  {
    icone: 'layers',
    titulo: 'Você acompanha cada etapa',
    texto:
      'O projeto avança em partes. Você vê, testa e pede ajustes antes da versão final, sem esperar meses para saber como vai ficar.',
  },
  {
    icone: 'support',
    titulo: 'Entrega, treinamento e suporte',
    texto:
      'A solução entra em uso, quem vai operar recebe treinamento e você conta com 30 dias de suporte para dúvidas e ajustes.',
  },
];
