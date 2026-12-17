import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, CATEGORIAS } from './constantes';

export { SITE, CATEGORIAS, LOCAIS } from './constantes';

export type Noticia = CollectionEntry<'noticias'>;

export function categoria(slug: string) {
  return CATEGORIAS.find((c) => c.slug === slug) ?? CATEGORIAS[0];
}

/** Junta o endereço base do site (ex.: /olha-noticias/) com um caminho interno. */
export function url(caminho = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const limpo = caminho.replace(/^\//, '');
  return `${base}/${limpo}`;
}

/** Imagens do painel já vêm com o endereço base; imagens externas ficam como estão. */
export function imagem(src?: string) {
  if (!src) return undefined;
  if (/^https?:\/\//.test(src)) return src;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return src.startsWith(base + '/') ? src : url(src);
}

export const linkNoticia = (n: Noticia) => url(`noticia/${n.id}/`);
export const linkCategoria = (slug: string) => url(`categoria/${slug}/`);

/** Todas as notícias publicadas (sem rascunhos), da mais nova para a mais antiga. */
export async function todasNoticias() {
  const lista = await getCollection('noticias', ({ data }) => !data.rascunho);
  return lista.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

const fmtData = new Intl.DateTimeFormat('pt-BR', {
  day: 'numeric', month: 'long', year: 'numeric', timeZone: SITE.fuso,
});
const fmtHora = new Intl.DateTimeFormat('pt-BR', {
  hour: '2-digit', minute: '2-digit', timeZone: SITE.fuso,
});
const fmtCurta = new Intl.DateTimeFormat('pt-BR', {
  day: '2-digit', month: '2-digit', timeZone: SITE.fuso,
});

export const dataLonga = (d: Date) => fmtData.format(d);
export const hora = (d: Date) => fmtHora.format(d).replace(':', 'h');
export const dataHora = (d: Date) => `${dataLonga(d)}, às ${hora(d)}`;
export const dataCurta = (d: Date) => `${fmtCurta.format(d)} · ${hora(d)}`;
