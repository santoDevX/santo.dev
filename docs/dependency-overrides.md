# Overrides de dependências

Os overrides ficam em `pnpm-workspace.yaml`. Cada um existe por um motivo e deve ser removido quando o motivo acabar.

## css-select, css-what e domutils (via svgo)

- **Motivo:** alertas do Dependabot nas versões que o `svgo` 4.1.0 puxa (`css-what` 7.x e `domutils` 3.x). As correções só existem em `css-what` 8.1.0 e `domutils` 4.1.0, e o `svgo` ainda não as aceita.
- **Cadeia:** `astro > svgo > css-select > css-what, domutils`.
- **Versões fixadas:** `css-select ^7.0.0`, `css-what ^8.1.0`, `domutils ^4.1.0`.
- **Risco:** o `svgo` foi feito para `css-select` 6 e `css-what` 7. O `svgo` só roda se o `svgoOptimizer` do astro for configurado, o que hoje não acontece. Ao ativá-lo, conferir a saída dos SVGs.
- **Quando remover:** quando `npm view svgo dependencies` mostrar `css-select ^7`, `css-what ^8.1` e `domutils` resolvendo para 4.1.0 ou mais. Remover o override, rodar `pnpm install` e `pnpm build`, e confirmar que não há alertas abertos.
