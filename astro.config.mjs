// @ts-check
import { defineConfig } from 'astro/config';

// Endereço grátis do GitHub Pages: https://maxxcom2x.github.io/olha-noticias/
// Quando tiver um domínio próprio (ex.: olhanoticias.com.br), troque `site`
// pelo domínio, apague a linha `base` e ajuste `public_folder` em public/admin/config.yml.
export default defineConfig({
  site: 'https://maxxcom2x.github.io',
  base: '/olha-noticias',
  trailingSlash: 'always',
});
