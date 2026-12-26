# Dependabot

A configuração fica em `.github/dependabot.yml` e cobre dois ecossistemas: as dependências do pnpm e as actions dos workflows.

## Como funciona

- **Frequência:** toda segunda às 06:00 (horário de Brasília).
- **Cooldown de 7 dias:** uma versão só é proposta uma semana depois de publicada. Isso reduz o risco de instalar um pacote comprometido que ainda não foi retirado do registro.
- **Agrupamento:**
  - **pnpm:** atualizações minor e patch chegam juntas em um PR, e cada major chega em um PR separado.
  - **actions:** todas chegam em um PR só. As actions estão fixadas por SHA completo, e o Dependabot atualiza o SHA e o comentário de versão juntos.
- **Commits:** seguem Conventional Commits (`chore(deps): ...` e `ci(deps): ...`). O próprio Dependabot aplica o label `dependencies` nos PRs.

## Atualizações de segurança

Os alertas e as atualizações de segurança do Dependabot ficam ativados nas configurações do repositório e não dependem desse arquivo. PRs de segurança ignoram o cooldown e o agendamento.

## Ao revisar um PR do Dependabot

- Esperar o CI passar (typecheck, testes, build e Lighthouse).
- Em major, ler o changelog antes de mergear.
- Se uma atualização conflitar com um override, consultar `docs/dependency-overrides.md`.
