# clone-tabnews-ia

Implementação do https://tabnews.com.br para o curso https://curso.dev utilizando agentes de IA

## skills do projeto

https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices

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
