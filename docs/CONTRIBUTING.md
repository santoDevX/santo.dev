# Contribuindo

## Issues

Abra pelos formulários em **Issues → New issue**: "🐛 Bug report", "✨ Feature request" ou "🔒 Security report". Issues em branco estão desativadas.

## Branches

Sempre a partir da `main`, com o prefixo do tipo de mudança: `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `test/`, `perf/`, `style/`, `build/`, `ci/`. Exemplo: `fix/contact-form-focus`.

## Commits

Seguem [Conventional Commits](https://www.conventionalcommits.org/) em inglês: `tipo(escopo): descrição`, com descrição curta e objetiva. O escopo é opcional.

```
feat(services): add mobile app page
fix(seo): noindex styleguide
```

## Pull requests

- O título do PR também segue Conventional Commits, sem travessão. O repositório só aceita squash merge, então o título vira o commit na `main`. O workflow `PR title` valida o formato a cada edição do título.
- Preencha o template: o que mudou, por quê, como verificar e o checklist.
- Use uma palavra de fechamento (`Closes #12`) para ligar a issue.
- Um PR por assunto. Mudanças visuais levam print de antes e depois.
- O CI precisa passar: lint, formatação e imports verificados pelo Biome, typecheck, testes, build e orçamentos do Lighthouse.
- A branch é apagada automaticamente após o merge.

## Verificações locais

```sh
corepack pnpm check
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm lighthouse
```
