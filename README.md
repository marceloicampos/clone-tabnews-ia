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

O Next.js 16 exige Node 20.9 ou mais novo. O projeto usa Node 26, que pode ser instalado com o `nvm`:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/master/install.sh | bash
# feche e abra o terminal
nvm install 26
nvm alias default 26
```

O `nvm alias default` faz os novos terminais abrirem no Node 26. A versão também está no `.nvmrc`: dentro da pasta do projeto, `nvm use` (sem número) seleciona a versão certa. O CI lê a versão do campo `engines` do `package.json`. Ao trocar de versão, atualize os dois arquivos.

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

## Instalação de Bancos de Dados

> **Nunca exponha credenciais de banco** em commits, PRs, issues, prints ou logs. Os valores entre `<>` abaixo são apenas exemplos de preenchimento.

### Banco local (Docker)

O banco local é um PostgreSQL 19.0 (imagem `postgres:19.0-alpine`) e serve apenas para desenvolvimento e testes.

#### 1. Instalar o Docker

No WSL, instale o [Docker Desktop](https://docs.docker.com/desktop/features/wsl/) no Windows e ative a integração com a sua distribuição em **Settings → Resources → WSL Integration**. Depois confira no terminal do WSL:

```bash
docker --version
docker compose version
```

Não é preciso instalar o Postgres na máquina: o Docker baixa a imagem na primeira execução.

#### 2. Configurar o `.env.development`

O arquivo já vem no clone, na raiz do projeto, e funciona sem alterações. Ele define as variáveis usadas pelo container e pela aplicação:

```bash
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=<seu_usuario>
POSTGRES_PASSWORD=<sua_senha>
POSTGRES_DB=<nome_do_banco>
```

Este arquivo é versionado: use nele somente credenciais descartáveis do banco local, nunca as de preview ou production. Também não defina `DATABASE_URL` nele, porque a aplicação dá preferência a ela e deixaria de usar o banco local.

#### 3. Entender o `infra/compose.yaml`

O arquivo também já vem pronto no clone. Os pontos principais são:

```yaml
services:
  database:
    container_name: postgres-dev
    image: postgres:19.0-alpine # versão do Postgres
    env_file:
      - ../.env.development # usuário, senha e nome do banco
    ports:
      - "5432:5432" # porta na máquina:porta no container
```

O arquivo completo tem ainda um `healthcheck`, que informa quando o banco está pronto para receber conexões.

Se a porta 5432 já estiver em uso, troque só o primeiro número (por exemplo, `"5433:5432"`) e use o mesmo valor em `POSTGRES_PORT`.

#### 4. Subir o banco

```bash
npm run services:up
docker compose -f infra/compose.yaml ps
```

O banco está pronto quando o status mostrar `healthy`.

#### 5. Conferir a conexão

Com o banco no ar, inicie a aplicação:

```bash
npm run dev
```

Em outro terminal, chame a rota de status:

```bash
curl http://localhost:3000/api/v1/status
```

A resposta deve trazer `"version":"19.0"` em `dependencies.database`.

#### Comandos do dia a dia

| Comando                 | O que faz                                        |
| ----------------------- | ------------------------------------------------ |
| `npm run services:up`   | Cria e inicia o banco                            |
| `npm run services:stop` | Para o banco e mantém os dados                   |
| `npm run services:down` | Remove o container, e o banco volta vazio depois |

- O `npm test` sobe o banco sozinho, mas o Docker precisa estar em execução.
- Se mudar o usuário, a senha ou o nome do banco, rode `npm run services:down` e depois `npm run services:up`. O Postgres só lê esses valores ao criar um banco novo.

### Banco de preview (Neon + Vercel)

O banco de preview é um PostgreSQL 19 hospedado no [Neon](https://neon.com) e atende os deploys de preview da Vercel, criados a cada push em uma branch diferente da `main`. A conexão usa uma única variável, a `DATABASE_URL`, cadastrada somente na Vercel.

O projeto usa **dois bancos separados no Neon**: um só para preview e outro só para production. Assim, um teste no preview nunca altera os dados de production. Esta parte trata apenas do banco de preview.

As credenciais do projeto original não vêm no clone. Para ter o seu ambiente de preview, você precisa de:

- um repositório seu no GitHub (por exemplo, um fork deste);
- uma conta na [Vercel](https://vercel.com), com esse repositório importado como projeto;
- uma conta no [Neon](https://neon.com).

#### 1. Criar o banco no Neon

1. No console do Neon, clique em **New Project**.
2. Escolha um nome (por exemplo, `clone-tabnews-preview`) e a região.
3. Em **Services**, expanda **Postgres database** e selecione a versão **19**. Ela não é a padrão do Neon.
4. Conclua a criação do projeto.

Este banco é exclusivo do preview. Não o reaproveite em production.

#### 2. Copiar a URL de conexão

No projeto do Neon criado para o preview, clique em **Connect** e copie a connection string. Ela tem este formato:

```text
postgresql://<usuario>:<senha>@<host>/<banco>?sslmode=require
```

A URL contém a senha do banco. Copie direto do Neon para a Vercel, sem salvar em arquivos do projeto, nem no `.env.development`.

#### 3. Cadastrar a `DATABASE_URL` na Vercel

1. No projeto da Vercel, abra **Environment Variables**.
2. Em **Name**, informe `DATABASE_URL`.
3. Em **Value**, cole a URL do banco de preview.
4. Se a tela pedir o tipo da variável, escolha **Secret**, que não pode ser lido depois de salvo.
5. Em ambientes, marque somente **Preview**. Deixe **Production** desmarcado.
6. Clique em **Save**.

A variável de production tem o mesmo nome, `DATABASE_URL`, mas é um cadastro à parte, com a URL do outro banco. A Vercel entrega a cada deploy o valor do ambiente dele.

A variável só vale para deploys feitos depois do cadastro. Se já existir um preview, faça um **Redeploy** dele na Vercel.

Não é preciso mudar o código: quando a `DATABASE_URL` existe, o `infra/database.js` dá preferência a ela e conecta com SSL, exigido pelo Neon. Sem ela, usa as variáveis `POSTGRES_*` do banco local.

#### 4. Gerar um preview

Envie uma branch para o seu repositório:

```bash
git switch -c minha-branch
# faça suas alterações e o commit
git push -u origin minha-branch
```

A Vercel cria o deploy automaticamente. O link aparece no painel da Vercel, em **Deployments**, e no comentário dela no PR, se você abrir um.

#### 5. Testar a conexão

No navegador, logado na Vercel, abra:

```text
https://<url-do-preview>/api/v1/status
```

A resposta deve ter este formato, com uma versão que começa com `19`:

```json
{
  "updated_at": "<data e hora atual>",
  "dependencies": {
    "database": {
      "version": "19.0 (<build do Neon>)",
      "max_connections": 901,
      "opened_connections": 1
    }
  }
}
```

Os números de conexões variam conforme o plano e o uso do banco.

| Resultado          | O que significa                                                                                                                                                               |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `200`              | O preview está conectado ao banco                                                                                                                                             |
| `302` para o login | Os previews são protegidos pela Vercel. Entre na sua conta e abra o link de novo                                                                                              |
| `500`              | A conexão falhou. Confira se a `DATABASE_URL` está marcada para **Preview**, se a URL do banco de preview foi copiada inteira e se o deploy foi feito depois do cadastro dela |

O `npm test` não testa este banco: ele usa sempre o banco local.

#### Se a credencial vazar

Apagar o commit ou a mensagem não basta. Troque a senha do usuário do banco de preview no Neon, atualize a `DATABASE_URL` de **Preview** na Vercel e faça um novo deploy.

### Banco de production (Neon + Vercel)

O banco de production é outro PostgreSQL 19 no Neon, separado do banco de preview. Ele atende o site publicado, que a Vercel atualiza a cada mudança na `main`. A conexão também usa a `DATABASE_URL`, com um cadastro próprio para **Production**.

Os pré-requisitos são os mesmos do banco de preview: repositório próprio no GitHub, projeto na Vercel e conta no Neon.

#### 1. Criar o banco no Neon

Crie um novo projeto no Neon, como no passo 1 do banco de preview, com estas diferenças:

- use um nome que não se confunda com o de preview (por exemplo, `clone-tabnews-production`);
- selecione de novo a versão **19** do Postgres, a mesma dos outros ambientes.

Este banco guarda os dados reais do site. Não o use para testes nem no desenvolvimento local.

#### 2. Cadastrar a `DATABASE_URL` na Vercel

1. No projeto do Neon criado para production, clique em **Connect** e copie a connection string.
2. No projeto da Vercel, abra **Environment Variables**.
3. Em **Name**, informe `DATABASE_URL`.
4. Em **Value**, cole a URL do banco de production.
5. Se a tela pedir o tipo da variável, escolha **Secret**.
6. Em ambientes, marque somente **Production**. Deixe **Preview** desmarcado.
7. Clique em **Save**.

No fim, a Vercel deve ter dois cadastros de `DATABASE_URL`: um para **Preview** e outro para **Production**, cada um com a URL do seu banco.

#### 3. Publicar em production

A variável só vale para deploys feitos depois do cadastro. Há duas formas de gerar um:

- **Com mudanças no código:** abra um PR, confira o preview e faça o merge na `main`. A Vercel publica automaticamente.
- **Sem mudanças no código:** na Vercel, abra **Deployments** e faça um **Redeploy** do último deploy de production.

#### 4. Testar a conexão

O domínio de production aparece na página do projeto na Vercel. Na configuração padrão ele é público, então o teste pode ser feito pelo terminal, sem login:

```bash
curl -i https://<seu-dominio-de-production>/api/v1/status
```

A resposta deve ser `200`, no mesmo formato mostrado no banco de preview e com uma versão que começa com `19`.

| Resultado          | O que significa                                                                                                                                              |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `200`              | O site está conectado ao banco                                                                                                                               |
| `302` para o login | O endereço é protegido. Confira se você usou o domínio de production, e não a URL de um deploy específico                                                    |
| `500`              | A conexão falhou. Confira se a `DATABASE_URL` está marcada para **Production**, se a URL foi copiada inteira e se o deploy foi feito depois do cadastro dela |

A rota não informa a qual dos bancos está conectada. Para ter certeza de que preview e production não foram trocados, confira na Vercel o ambiente marcado em cada cadastro.

#### Se a credencial vazar

Troque imediatamente a senha do usuário do banco de production no Neon, atualize a `DATABASE_URL` de **Production** na Vercel e faça um **Redeploy**. Até o novo deploy terminar, o site fica sem acesso ao banco.

### Resumo dos ambientes

| Ambiente   | Onde fica o banco | Configuração                               | Quando é usado                        |
| ---------- | ----------------- | ------------------------------------------ | ------------------------------------- |
| Local      | Docker            | `POSTGRES_*` no `.env.development`         | `npm run dev` e `npm test`            |
| Preview    | Neon              | `DATABASE_URL` de **Preview** na Vercel    | Push em branches diferentes da `main` |
| Production | Neon              | `DATABASE_URL` de **Production** na Vercel | Mudanças na `main`                    |
