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
corepack pnpm check
corepack pnpm test
corepack pnpm build
corepack pnpm lighthouse
```

O workflow do GitHub executa essas quatro verificações em cada push e pull request. O Lighthouse mede o `dist/` gerado pelo `build`, então rode o `build` antes dele. Ele mede as páginas públicas em mobile, com meta de performance ≥95 e 100 em acessibilidade, boas práticas e SEO.

## Contribuição

Fluxo de issues, branches, commits e pull requests em [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md).

## Dependências

Overrides do pnpm e o motivo de cada um estão em [docs/dependency-overrides.md](docs/dependency-overrides.md).

## Cloudflare Workers

O site é pré-renderizado pelo Astro. O Wrangler publica `dist/` como assets estáticos, sem adaptador Cloudflare. O deploy roda no Workers Builds a cada push na `main`.

## Páginas

- `/`: site institucional.
- `/styleguide/`: cores, tipografia, espaçamento e amostra interativa de tema.
- `/sitemap-index.xml`: sitemap gerado pelo Astro.

Os arquivos de fonte e suas licenças estão em `public/fonts/`. A imagem de EloSpark é importada por `astro:assets` e convertida em WebP durante o build.
