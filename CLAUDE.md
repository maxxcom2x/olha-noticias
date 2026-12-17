# Olha Notícias

Portal de notícias focado em Rondonópolis, Mato Grosso, Brasil e mundo (nessa ordem de prioridade). O dono fala português e não é programador: explique tudo em português simples.

## Como funciona
- **Astro 7** gera o site estático. Precisa de Node >= 22.23.4: use `C:\Program Files\nodejs\node.exe`. O `node` em `~/.editor-video` é uma cópia antiga de outra ferramenta e pode aparecer antes no PATH.
- **Sveltia CMS** em `public/admin/` (config em `public/admin/config.yml`) é o painel. Login com token do GitHub, sem servidor.
- **GitHub Pages** via `.github/workflows/publicar.yml`, a cada push na `main`. Repositório: `maxxcom2x/olha-noticias`.
- Notícias: `src/content/noticias/*.md`, schema em `src/content.config.ts`. Fotos em `public/imagens/noticias/`.

## Regras
- Categorias ficam em DOIS lugares: `src/lib/constantes.ts` e `public/admin/config.yml`. Mude os dois juntos.
- O site usa `base: '/olha-noticias'`. Links internos sempre via `url()` / `linkNoticia()` / `linkCategoria()` em `src/lib/site.ts`. Ao mudar para domínio próprio: tire o `base`, troque o `site` e o `public_folder` do CMS.
- Datas no fuso `America/Cuiaba`.
- Nunca invente notícias reais. Conteúdo de teste deve ter "[Exemplo]" no título.
