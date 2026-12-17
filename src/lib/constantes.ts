// Para criar ou renomear uma categoria, mude aqui E em public/admin/config.yml.

export const SITE = {
  nome: 'Olha Notícias',
  slogan: 'Rondonópolis, Mato Grosso, Brasil e o mundo',
  cidade: 'Rondonópolis – MT',
  fuso: 'America/Cuiaba',
};

export const CATEGORIAS = [
  { slug: 'brasil', nome: 'Brasil', cor: '#0B5CAD' },
  { slug: 'cidades', nome: 'Cidades', cor: '#D62828' },
  { slug: 'educacao', nome: 'Educação', cor: '#6A3FB5' },
  { slug: 'esporte', nome: 'Esporte', cor: '#C75F00' },
  { slug: 'meio-ambiente', nome: 'Meio Ambiente', cor: '#2F8F46' },
  { slug: 'mundo', nome: 'Mundo', cor: '#0E7C86' },
  { slug: 'variedades', nome: 'Variedades', cor: '#C2185B' },
] as const;

export const LOCAIS = ['Rondonópolis', 'Mato Grosso', 'Brasil', 'Mundo'] as const;
