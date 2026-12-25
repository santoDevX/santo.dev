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

O workflow do GitHub executa essas quatro verificações em cada push e pull request. O Lighthouse mede as páginas públicas em mobile, com meta de performance ≥95 e 100 em acessibilidade, boas práticas e SEO.

## Cloudflare Workers

O site é pré-renderizado pelo Astro. O Wrangler publica `dist/` como assets estáticos, sem adaptador Cloudflare.

```sh
corepack pnpm cf:dev
corepack pnpm deploy
```

Para publicação contínua, conecte o repositório `santoDevX/santo.dev` em **Workers & Pages → Create application → Import a repository** no painel Cloudflare. Use a branch `main`, comando de build `pnpm build` e comando de deploy `pnpm dlx wrangler@latest deploy`. O nome do Worker deve ser `santo-dev`. A configuração em `wrangler.jsonc` associa o domínio personalizado `santo.dev.br` ao Worker. O deploy exige a zona `santo.dev.br` ativa na conta.

## Páginas

- `/` — site institucional.
- `/styleguide/` — cores, tipografia, espaçamento e amostra interativa de tema.
- `/sitemap-index.xml` — sitemap gerado pelo Astro.

Os arquivos de fonte e suas licenças estão em `public/fonts/`. A imagem de EloSpark é importada por `astro:assets` e convertida em WebP durante o build.

## Licença

O código é licenciado sob a [Apache License 2.0](LICENSE). O nome e a marca santo.dev, o logo, os textos, as imagens em `public/og/`, o favicon e as imagens de projetos de clientes são propriedade de santo.dev, com todos os direitos reservados, e não estão cobertos por essa licença. As fontes em `public/fonts/` seguem a licença própria indicada em `OFL.txt`.
