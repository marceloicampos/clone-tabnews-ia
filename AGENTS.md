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

## Antes de concluir uma tarefa

- Rode `npm run lint` e `npm run format:check`. Se a formatação falhar, rode `npm run format`.
