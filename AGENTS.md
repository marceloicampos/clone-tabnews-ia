# AGENTS.md

Orientações para agentes de IA trabalharem neste repositório

## Sobre o projeto

**clone-tabnews-ia** é uma implementação do [TabNews](https://tabnews.com.br), a comunidade brasileira de tecnologia, feita para o curso [curso.dev](https://curso.dev) com ajuda de agentes de IA.

## Stack

- Next.js (App Router)
- React

## Comandos

- `npm run dev`: servidor de desenvolvimento
- `npm run build`: build de produção
- `npm start`: executa o build de produção
- `npm run lint`: verifica o código com ESLint
- `npm run format`: formata os arquivos com Prettier
- `npm run format:check`: verifica a formatação sem alterar arquivos
- `npm test`: faz o build, sobe o servidor de produção, roda os testes com Vitest e desliga o servidor
- `npm run services:up`: sobe o Postgres local (Docker, credenciais em `.env.development`)
- `npm run services:stop`: para o container do Postgres
- `npm run services:down`: remove o container do Postgres

## Testes

- Toda rota (página ou API) precisa de um teste E2E em `tests/`, que faz requisições HTTP ao servidor de verdade (subido pelo `tests/global-setup.js`), que por sua vez acessa o banco de verdade (Postgres no Docker). Não use mocks do servidor nem do banco.
- Testes de rotas da API ficam em `tests/` espelhando o caminho da rota, por exemplo `tests/api/v1/status/get.test.js` para `GET /api/v1/status`.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`: toda mudança entra por uma branch e um PR.
- Sempre comece da `main` atualizada:

  ```bash
  git switch main
  git pull --ff-only
  git switch -c <tipo>/<descricao-curta>
  ```

- Faça commits pequenos na branch, envie com `git push -u origin <branch>` e abra um PR para a `main`.
- O merge só acontece depois que os checks do PR (ESLint, Prettier e Vitest) passarem.
- Depois do merge, volte para a `main` atualizada e apague a branch no local e no remoto:

  ```bash
  git switch main
  git pull --ff-only
  git branch -d <branch>
  git push origin --delete <branch>
  ```

## Antes de concluir uma tarefa

- Rode `npm run lint` e `npm run format:check`. Se a formatação falhar, rode `npm run format`.
