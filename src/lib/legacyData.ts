export interface LegacyPost {
  slug: string;
  title: string;
  content: string;
  date: string;
}

export const legacyPosts: LegacyPost[] = [
  {
    slug: 'boas-vindas',
    title: 'Bem-vindo ao nosso projeto inicial',
    content: 'Este é o conteúdo migrado do projeto Gatsby original. Bem-vindo ao nosso blog!',
    date: '2023-10-27',
  },
  {
    slug: 'sobre-nos',
    title: 'Sobre o Projeto',
    content: 'Esta página contém informações sobre a transição de Gatsby para Next.js.',
    date: '2023-10-28',
  }
];

export const legacyAbout = {
  title: 'Sobre Nós',
  description: 'Esta é a página Sobre, construída originalmente com Gatsby e agora evoluída para Next.js com Jamstack.',
};
