# Arquitetura

O site é 100% estático: o Astro gera HTML no build e o Cloudflare serve os arquivos. Não há backend, banco de dados nem framework de UI no cliente. O único JavaScript próprio enviado ao navegador é o da troca de tema.

```mermaid
flowchart LR
  data[src/data] --> components[src/components]
  components --> pages[src/pages]
  layouts[src/layouts] --> pages
  styles[src/styles] --> layouts
  pages -->|astro build| dist[dist/]
  dist -->|Workers Builds| cf[Cloudflare Workers]
```

## Estrutura

| Pasta | Responsabilidade |
| --- | --- |
| `src/pages/` | Rotas. Cada arquivo vira uma URL e define título, descrição e dados estruturados da página |
| `src/layouts/` | `SiteLayout.astro`: `<head>`, SEO, Open Graph e JSON-LD comuns a todas as páginas |
| `src/components/home/` | Seções da página inicial, uma por arquivo |
| `src/components/ui/` | Peças reutilizáveis: logo, ícone, botão de tema e link de WhatsApp |
| `src/components/MarketingPage.astro` | Estrutura das páginas de serviço e de projeto |
| `src/data/` | Conteúdo: `site.ts` tem os contatos, `home.ts` tem os textos da página inicial |
| `src/scripts/` | JavaScript do navegador |
| `src/styles/` | CSS global, da home, das páginas de marketing e do styleguide |
| `src/assets/` | Imagens otimizadas no build pelo `astro:assets` |
| `public/` | Arquivos servidos sem processamento: fontes, favicon, imagens sociais, `robots.txt` e `llms.txt` |
| `tests/` | Testes do Vitest |

## Onde mexer

- **Contatos:** `src/data/site.ts`. O telefone também está em `public/llms.txt`, que é estático e precisa ser atualizado à mão.
- **Textos da página inicial:** `src/data/home.ts`, exceto o título do hero e os projetos, que ficam nos componentes.
- **Nova página de serviço ou projeto:** criar o arquivo em `src/pages/` usando `MarketingPage` e incluir a URL em `.lighthouserc.json`. O sitemap é gerado sozinho.

## Tema

O site inteiro usa um único tema. As cores são variáveis CSS definidas só em `src/styles/tokens.css`: `:root` tem o tema claro e `:root.t-dark`, o escuro. As outras folhas de estilo usam `var(--token)`, sem cor fixa para fundo, texto ou borda.

- `src/components/ui/ThemeInit.astro` fica no `<head>` do `SiteLayout` e aplica a classe `t-dark` no `<html>` antes de a página ser pintada. Usa a escolha salva e, se não houver, o tema do sistema (`prefers-color-scheme`).
- `src/components/ui/ThemeToggle.astro` é o botão, e `src/scripts/theme.ts` trata o clique: alterna a classe e guarda a escolha no `localStorage`, na chave `santoDevX-theme`.

## CI

O workflow `ci.yml` roda em pull requests e em pushes na `main`: Biome, testes, build com verificação de tipos e Lighthouse. O `pr-title.yml` valida o título do PR.

O Lighthouse mede as páginas públicas em mobile e exige performance de no mínimo 95 e nota 100 em acessibilidade, boas práticas e SEO. Os limites de peso e de Web Vitals estão em `.lighthouserc.json`.

## Deploy

O Workers Builds publica `dist/` como assets estáticos a cada push na `main`, sem adaptador do Astro. O domínio e a pasta publicada estão em `wrangler.jsonc`.

Endereços inexistentes recebem a página `src/pages/404.astro` com status 404.
