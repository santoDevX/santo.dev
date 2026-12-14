# santo.dev

Site da santo.dev, fábrica de software de Salvador, BA. A página apresenta serviços, projetos, processo de trabalho, perguntas frequentes e contato.

## Stack

- Astro com renderização estática e React apenas nas ilhas interativas.
- Tailwind CSS v4 e tokens CSS da marca.
- Ark UI para componentes acessíveis no styleguide.
- pnpm como único gerenciador de pacotes.

## Desenvolvimento

Requer Node.js 22.23.4 ou mais recente e pnpm 12.15.0.

```sh
corepack pnpm install
corepack pnpm dev
```

## Verificações

```sh
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm lighthouse
```

O workflow do GitHub executa essas quatro verificações em cada push e pull request. O Lighthouse mede a home e `/styleguide/` em mobile, com meta de performance ≥95 e 100 em acessibilidade, boas práticas e SEO.

## Páginas

- `/` — site institucional.
- `/styleguide/` — cores, tipografia, espaçamento e amostra interativa de tema.
- `/sitemap-index.xml` — sitemap gerado pelo Astro.

Os arquivos de fonte e suas licenças estão em `public/fonts/`. A imagem de EloSpark é importada por `astro:assets` e convertida em WebP durante o build.
