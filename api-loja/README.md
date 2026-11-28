# API da Loja com carrinho

API REST da loja virtual com cadastro, login, catálogo, carrinho, formas de pagamento e compras. Feita com Node.js, Express, SQLite (`node:sqlite`) e JWT.

## Integrantes

- NOME DO INTEGRANTE 1
- NOME DO INTEGRANTE 2

## API publicada

https://SEU-SERVICO.onrender.com

## Como rodar

Precisa do Node.js `22.13` ou mais novo.

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo `.env` copiando o exemplo:

   ```bash
   cp .env.example .env
   ```

   Abra o `.env` e troque o valor do `JWT_SECRET` por uma frase longa e secreta. O `.env` não vai pro GitHub.

3. Inicie a API:

   ```bash
   npm start
   ```

   Ela fica em `http://localhost:3000`. O banco `data/banco.db` é criado sozinho na primeira vez, já com os produtos do `data/banco.sql`.

## Rotas

Menos as quatro rotas abertas, todas pedem o cabeçalho `Authorization: Bearer <token>`.

| Método | Rota | Corpo (JSON) | O que faz | Sucesso |
| --- | --- | --- | --- | --- |
| GET | `/` e `/status` | — | Confere se a API tá no ar (aberta) | 200 |
| POST | `/usuarios` | `{ "nome", "email", "senha" }` | Cria a conta (aberta) | 201 |
| POST | `/login` | `{ "email", "senha" }` | Faz login e devolve o token (aberta) | 200 |
| GET | `/produtos` | — | Lista os produtos (`?categoria=` e `?busca=`) | 200 |
| GET | `/produtos/:id` | — | Detalhes de um produto | 200 |
| POST | `/produtos` | `{ "nome", "descricao", "preco", "categoria", "estoque", "imagem" }` | Cadastra produto (admin) | 201 |
| PUT | `/produtos/:id` | campos que vão mudar | Edita produto (admin) | 200 |
| DELETE | `/produtos/:id` | — | Remove produto (admin) | 200 |
| GET | `/categorias` | — | Lista as categorias | 200 |
| GET | `/formas-pagamento` | — | Lista as formas de pagamento | 200 |
| GET | `/carrinho` | — | Mostra o carrinho do usuário logado | 200 |
| POST | `/carrinho/itens` | `{ "produtoId": 1, "quantidade": 1 }` | Adiciona um produto | 201 |
| PUT | `/carrinho/itens/:produtoId` | `{ "quantidade": 3 }` | Altera a quantidade | 200 |
| DELETE | `/carrinho/itens/:produtoId` | — | Remove um item | 200 |
| DELETE | `/carrinho` | — | Esvazia o carrinho | 200 |
| POST | `/compras` | `{ "formaPagamento": "pix" }` | Finaliza a compra | 201 |
| GET | `/compras` | — | Histórico do usuário logado | 200 |
| GET | `/compras/:id` | — | Detalhes de uma compra do usuário logado | 200 |

Preços sempre em centavos: `4990` é R$ 49,90. Todo erro volta como `{ "erro": "mensagem" }`.

## Estrutura

- `src/controllers`: recebe a requisição e devolve a resposta.
- `src/logic`: regras de negócio (estoque, totais, compra).
- `src/models`: classes `Usuario`, `Produto`, `ItemCarrinho` e `Compra`, com as validações.
- `src/repositories`: SQL no SQLite.
- `src/middlewares`: confere o token JWT.
- `data/banco.sql`: cria as tabelas e os produtos iniciais.
