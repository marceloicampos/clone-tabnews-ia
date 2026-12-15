# clone-tabnews-ia

Implementação do https://tabnews.com.br para o curso https://curso.dev utilizando agentes de IA

## Skills do Projeto

https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices

## Guardrails e quality gates

| Proteção                   | Temos? | Qual                                                                           | Onde roda                |
| -------------------------- | ------ | ------------------------------------------------------------------------------ | ------------------------ |
| Guardrail de lógica        | ✅ Sim | ESLint (regras do Next.js)                                                     | Local e remoto           |
| Guardrail de formatação    | ✅ Sim | Prettier                                                                       | Local e remoto           |
| Quality gate local         | ✅ Sim | Husky + lint-staged no `pre-commit` (Prettier + ESLint)                        | Cada commit              |
| Quality gate remoto        | ✅ Sim | GitHub Actions + regra "main protect" (ESLint, Prettier e Vitest obrigatórios) | Cada PR                  |
| Guardrail de comportamento | ✅ Sim | Vitest (home 200 com "Em Construção", URL inexistente 404)                     | Obrigatório só no remoto |

1. **Lógica:** o ESLint usa as regras do Next.js (`eslint-config-next/core-web-vitals`) e não aceita nenhum aviso (`--max-warnings=0`).
2. **Formatação:** o Prettier mantém o mesmo estilo em todos os arquivos. O `eslint-config-prettier` desliga as regras do ESLint que conflitariam com ele.
3. **Gate local:** a cada commit, o Husky roda o lint-staged, que verifica com Prettier e ESLint os arquivos do commit. Se algum falhar, o commit é bloqueado. Ele não roda o Vitest e pode ser pulado com `git commit --no-verify`.
4. **Gate remoto:** em todo PR, o GitHub Actions roda ESLint, Prettier e Vitest. A regra "main protect" torna os três obrigatórios para o merge, exige PR para mudar a `main` e impede apagar a `main` ou fazer force push nela.
5. **Comportamento:** o `npm test` faz o build, sobe o servidor de produção e verifica que a home responde 200 e mostra "Em Construção", e que uma URL inexistente responde 404. O Vitest só é obrigatório no remoto. Localmente, só roda se executar `npm test`.

## Rodando o projeto localmente (WSL)

### 1. Instalar o Node.js

O Next.js 16 exige Node 20.9 ou mais novo. O projeto usa Node 24, que pode ser instalado com o `nvm`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
# feche e abra o terminal
nvm install 24
nvm use 24
```

### 2. Configurar o Git

```bash
git config --global user.name "Seu Nome"
git config --global user.email "seu-email@exemplo.com"
```

Para fazer `git push`, autentique-se no GitHub com o GitHub CLI (`gh auth login`) ou com uma chave SSH.

### 3. Clonar e instalar as dependências

```bash
cd ~
git clone https://github.com/marceloicampos/clone-tabnews-ia.git
cd clone-tabnews-ia
npm install
```

Clone dentro do Linux (`~`) e não em `/mnt/c/...`: pelo `/mnt/c` o projeto fica mais lento e pode ter problemas com hooks e links simbólicos.

O `npm install` também roda o script `prepare`, que configura o Husky e o hook de pre-commit com lint-staged.

### 4. Conferir se está tudo certo

```bash
npm run lint
npm run format:check
npm run dev
```

Depois abra http://localhost:3000 no navegador.

### Observações

- Só vem no clone o que estiver no GitHub: antes de trocar de ambiente, faça commit e `git push` de tudo.
- `node_modules/` e `.next/` são ignorados pelo Git e são recriados pelo `npm install` e pelo `npm run dev`.
- `CLAUDE.md`, `AGENTS.md` e as skills em `.claude/` e `.agents/` estão versionados e vêm no clone.
