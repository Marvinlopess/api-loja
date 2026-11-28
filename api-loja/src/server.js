import express from "express";
import * as usuarioController from "./controllers/usuarioController.js";
import * as catalogoController from "./controllers/catalogoController.js";
import * as produtoController from "./controllers/produtoController.js";
import * as carrinhoController from "./controllers/carrinhoController.js";
import * as compraController from "./controllers/compraController.js";
import { autenticar } from "./middlewares/autenticar.js";

if (!process.env.JWT_SECRET) {
  console.error("Falta o JWT_SECRET no arquivo .env");
  process.exit(1);
}

const app = express();

app.use((request, response, next) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
  if (request.method === "OPTIONS") return response.sendStatus(204);
  next();
});
app.use(express.json());

const status = (request, response) => response.status(200).json({ status: "ok", mensagem: "A API da loja tá no ar!" });

app.get("/", status);
app.get("/status", status);
app.post("/usuarios", usuarioController.cadastrar);
app.post("/login", usuarioController.login);

app.get("/produtos", autenticar, produtoController.listar);
app.get("/produtos/:id", autenticar, produtoController.buscarPorId);
app.post("/produtos", autenticar, produtoController.criar);
app.put("/produtos/:id", autenticar, produtoController.atualizar);
app.delete("/produtos/:id", autenticar, produtoController.remover);

app.get("/categorias", autenticar, catalogoController.listarCategorias);
app.get("/formas-pagamento", autenticar, catalogoController.listarFormasPagamento);

app.get("/carrinho", autenticar, carrinhoController.mostrar);
app.post("/carrinho/itens", autenticar, carrinhoController.adicionar);
app.put("/carrinho/itens/:produtoId", autenticar, carrinhoController.alterarQuantidade);
app.delete("/carrinho/itens/:produtoId", autenticar, carrinhoController.remover);
app.delete("/carrinho", autenticar, carrinhoController.esvaziar);

app.post("/compras", autenticar, compraController.finalizar);
app.get("/compras", autenticar, compraController.listar);
app.get("/compras/:id", autenticar, compraController.buscarPorId);

app.use((request, response) => {
  response.status(404).json({ erro: `Rota não encontrada: ${request.method} ${request.originalUrl}` });
});

app.use((error, request, response, next) => {
  if (error.type === "entity.parse.failed") {
    return response.status(400).json({ erro: "O JSON que você mandou tá com erro de formatação." });
  }
  return response.status(500).json({ erro: "Deu um erro inesperado na API. Tenta de novo." });
});

const PORTA = Number(process.env.PORT || 3000);
app.listen(PORTA, () => console.log(`API disponível em http://localhost:${PORTA}`));
