/**
 * Seção "Projetos entregues": trabalhos feitos para clientes.
 *
 * Para adicionar um projeto:
 * 1. Coloque a imagem em src/assets/projetos/ (recomendado: 1200x900 px, 4:3,
 *    JPG ou PNG; o site gera versões menores em AVIF e WebP sozinho).
 * 2. Copie um bloco abaixo e preencha:
 *    - categoria: rótulo curto (ex.: "Material digital", "Site", "Sistema").
 *    - titulo / descricao: o que foi entregue e para que serve.
 *    - imagem: só o nome do arquivo (ex.: 'minha-imagem.jpg'). Se o arquivo
 *      não existir, o card mostra um espaço reservado e o build avisa.
 *    - alt: descrição da imagem para leitores de tela.
 *    - link (opcional): endereço público do trabalho, se houver.
 *
 * A ordem do array é a ordem de exibição. Com um projeto só, o card fica
 * horizontal em telas largas; com dois ou mais, vira uma grade.
 */
export interface Projeto {
  categoria: string;
  titulo: string;
  descricao: string;
  imagem?: string;
  alt?: string;
  link?: string;
}

export const projetos: Projeto[] = [
  {
    categoria: 'Material digital',
    titulo: 'Portfólio digital — Clínica Radiológica Ultra-Leo',
    descricao:
      'Portfólio institucional em PDF que apresenta a clínica, seus serviços de diagnóstico por imagem e seus diferenciais. A Ultra-Leo passou a ter um material único para enviar pelo WhatsApp, publicar nas redes sociais e imprimir em gráfica.',
    imagem: 'portfolio-ultraleo.jpg',
    alt: 'Capa e páginas internas do portfólio institucional da Clínica Radiológica Ultra-Leo',
  },
];
