# santo.dev

Site institucional da santo.dev, fábrica de software de Salvador, BA: serviços, projetos, processo de trabalho, perguntas frequentes e contato.

**Produção:** [santo.dev.br](https://santo.dev.br)

## Stack

- [Astro](https://docs.astro.build) com renderização estática e TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/docs) e tokens CSS da marca
- [Lucide](https://lucide.dev/icons) para ícones
- [Biome](https://biomejs.dev) para lint, formatação e imports
- [Vitest](https://vitest.dev) para testes e [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) para orçamentos de qualidade
- [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) para hospedagem

## Como rodar

Requer [Node.js](https://nodejs.org) 22.23.4 ou mais recente e [pnpm](https://pnpm.io/installation) 12.15.0.

```sh
pnpm install
pnpm dev
```

O site abre em `http://localhost:4321`.

## Comandos

| Comando | O que faz |
| --- | --- |
| `pnpm dev` | Servidor de desenvolvimento |
| `pnpm check` | Verifica lint, formatação e imports |
| `pnpm check:fix` | Igual ao `check`, aplicando as correções seguras |
| `pnpm typecheck` | Verifica os tipos |
| `pnpm test` | Testes |
| `pnpm build` | Verifica os tipos e gera `dist/` |
| `pnpm preview` | Serve o `dist/` localmente |
| `pnpm lighthouse` | Mede o `dist/`, exige `pnpm build` antes |

## Páginas

| Rota | Conteúdo |
| --- | --- |
| [`/`](https://santo.dev.br/) | Página inicial |
| [`/criacao-de-sites/`](https://santo.dev.br/criacao-de-sites/) | Serviço de sites e landing pages |
| [`/visibilidade-no-google/`](https://santo.dev.br/visibilidade-no-google/) | Serviço de visibilidade orgânica |
| [`/sistemas-sob-medida/`](https://santo.dev.br/sistemas-sob-medida/) | Serviço de sistemas personalizados |
| [`/projetos/elospark/`](https://santo.dev.br/projetos/elospark/) | Projeto EloSpark |
| [`/projetos/santopet/`](https://santo.dev.br/projetos/santopet/) | Modelo SantoPet |
| [`/styleguide/`](https://santo.dev.br/styleguide/) | Cores, tipografia e espaçamento (fora dos buscadores) |

## Documentação

- [Arquitetura](docs/architecture.md): estrutura de pastas, camadas, CI e deploy
- [Contribuição](CONTRIBUTING.md): issues, branches, commits e pull requests
- [Overrides de dependências](docs/dependency-overrides.md): versões forçadas e o motivo de cada uma
- [AGENTS.md](AGENTS.md): regras para agentes de IA

## Licença

Código sob [Apache 2.0](LICENSE). As fontes têm licença própria em [public/fonts/OFL.txt](public/fonts/OFL.txt).
