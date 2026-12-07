/**
 * Seção "Perguntas frequentes" da página inicial.
 * Para adicionar uma pergunta, copie um bloco abaixo. A ordem do array é a
 * ordem de exibição. Use só informações confirmadas (prazos, suporte etc.).
 */
export interface Pergunta {
  pergunta: string;
  resposta: string;
}

export const perguntas: Pergunta[] = [
  {
    pergunta: 'Quanto custa?',
    resposta:
      'O orçamento é gratuito. Depois de uma conversa para entender o que a sua empresa precisa, você recebe uma proposta por escrito com o que será feito, o prazo e o valor, antes de qualquer compromisso.',
  },
  {
    pergunta: 'Quanto tempo leva?',
    resposta:
      'Depende do tipo de projeto. Portfólios e materiais digitais ficam prontos de 3 a 7 dias, e landing pages, de 7 a 15 dias. Sites e sistemas têm o prazo definido na proposta, conforme o tamanho do projeto, com início imediato após a aprovação.',
  },
  {
    pergunta: 'Não entendo de tecnologia. Vai ser complicado?',
    resposta:
      'Não. A proposta é escrita em linguagem simples, você acompanha cada etapa e quem vai usar recebe treinamento na entrega.',
  },
  {
    pergunta: 'E se der problema depois da entrega?',
    resposta:
      'Todo projeto tem 30 dias de suporte depois da entrega, para dúvidas e ajustes. Nos serviços por assinatura, o suporte já está incluído no pacote.',
  },
  {
    pergunta: 'Vocês atendem empresas de fora de Leopoldina?',
    resposta:
      'Sim. A Castilho Tech fica em Leopoldina/MG e atende empresas de outras cidades. O atendimento é feito pelo WhatsApp e por e-mail.',
  },
  {
    pergunta: 'Minha empresa é pequena. Faz sentido?',
    resposta:
      'Faz. A Castilho Tech trabalha com pequenas e médias empresas e também tem produtos prontos, como o Invexa e o Cotaí, para quem quer começar com algo mais simples.',
  },
];
