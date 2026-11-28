# API da Loja com carrinho
## Integrantes

- Marvin Kauan Lizzi Lopes
- Matheus Benvenuti Machado

## API publicada

https://api-loja-202z.onrender.com

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Crie o arquivo `.env` copiando o exemplo:

   ```bash
   cp .env.example .env
   ```

   Abra o `.env` e troque o valor do `JWT_SECRET` por uma frase longa e secreta.

3. Inicie a API:

   ```bash
   npm start
   ```

   Ela fica em `http://localhost:3000`. O banco `data/banco.db` é criado sozinho na primeira vez, já com os produtos do `data/banco.sql`.

## Rotas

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
