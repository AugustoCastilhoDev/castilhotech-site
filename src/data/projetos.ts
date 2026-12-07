/**
 * Seção "Projetos entregues": trabalhos feitos para clientes.
 *
 * Para adicionar um projeto, copie um bloco abaixo e preencha:
 * - categoria: rótulo curto (ex.: "Material digital", "Site", "Sistema").
 * - titulo / descricao: o que foi entregue e para que serve.
 * - imagem: caminho a partir de public/ (ex.: '/projetos/minha-imagem.jpg').
 *   Enquanto o arquivo não existir em public/projetos/, o card mostra um
 *   espaço reservado. Tamanho recomendado: 1200x900 px (4:3), JPG ou WebP.
 * - alt: descrição da imagem para leitores de tela.
 * - link (opcional): endereço público do trabalho, se houver.
 *
 * A ordem do array é a ordem de exibição.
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
      'Portfólio institucional em PDF apresentando a clínica, seus serviços de diagnóstico por imagem e diferenciais, para uso no WhatsApp e nas redes sociais, com versão pronta para impressão gráfica.',
    imagem: '/projetos/portfolio-ultraleo.jpg',
    alt: 'Capa e páginas internas do portfólio institucional da Clínica Radiológica Ultra-Leo',
  },
];
