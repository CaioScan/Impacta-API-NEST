# API de Usuários em Memória

API REST desenvolvida com Node.js, TypeScript e NestJS para a atividade da Aula 3 de API Development with AI. Os usuários existem somente na memória da aplicação; portanto, os dados são apagados sempre que o servidor reinicia.

## Alunos

- Melissa Santos
- Rafael Evangelista
- Juan Pablo
- Anderson Sousa
- Kevin Siqueira

## Funcionalidades

- Cadastrar usuário com nome e e-mail
- Consultar todos os usuários
- Consultar um usuário pelo ID
- Excluir um usuário pelo ID
- Validar nome e formato do e-mail
- Impedir e-mails duplicados

## Tecnologias

- Node.js 22
- NestJS 11
- TypeScript
- Jest e Supertest
- Docker

## Rotas

| Método | Rota | Descrição | Status de sucesso |
| --- | --- | --- | --- |
| `POST` | `/usuarios` | Cria um usuário | `201` |
| `GET` | `/usuarios` | Lista todos os usuários | `200` |
| `GET` | `/usuarios/:id` | Busca um usuário | `200` |
| `DELETE` | `/usuarios/:id` | Exclui um usuário | `204` |

Exemplo de corpo para criar um usuário:

```json
{
  "nome": "Ana Souza",
  "email": "ana.souza@email.com"
}
```

## Como rodar no VS Code

### Pré-requisitos

Instale o [Node.js 22 LTS](https://nodejs.org/) e o [Visual Studio Code](https://code.visualstudio.com/).

1. Abra o VS Code.
2. Selecione **Arquivo > Abrir Pasta** e escolha a pasta deste projeto.
3. Abra o terminal integrado em **Terminal > Novo Terminal**.
4. Instale as dependências:

```bash
npm install
```

5. Inicie a API em modo de desenvolvimento:

```bash
npm run start:dev
```

6. Aguarde a mensagem indicando que a aplicação iniciou. A API estará em `http://localhost:3000`.

O arquivo `requests.http` contém exemplos prontos. Instale a extensão recomendada **REST Client**, abra esse arquivo e clique em **Send Request** sobre cada chamada. Para depurar, pressione `F5` e selecione **NestJS: iniciar com depuração**.

## Como testar

```bash
npm test
npm run test:e2e
```

## Como rodar com Docker

Com Docker Desktop instalado e aberto, execute:

```bash
docker compose up --build
```

Para encerrar:

```bash
docker compose down
```

## Observação sobre os dados

O repositório usa um array privado em memória, sem banco de dados ou arquivo de persistência. Essa escolha atende ao enunciado da atividade, mas não deve ser usada para armazenar dados permanentes em produção.
