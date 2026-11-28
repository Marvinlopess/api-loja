import db from "../database/conexao.js";

export function listar({ categoria, busca }) {
  let sql = "SELECT * FROM produtos WHERE 1 = 1";
  const parametros = [];

  if (categoria) {
    sql += " AND categoria = ?";
    parametros.push(categoria);
  }
  if (busca) {
    sql += " AND nome LIKE ?";
    parametros.push(`%${busca}%`);
  }

  return db.prepare(`${sql} ORDER BY id`).all(...parametros);
}

export function buscarPorId(id) {
  return db.prepare("SELECT * FROM produtos WHERE id = ?").get(id) ?? null;
}

export function criar({ nome, descricao, preco, categoria, estoque, imagem }) {
  const resultado = db
    .prepare("INSERT INTO produtos (nome, descricao, preco, categoria, estoque, imagem) VALUES (?, ?, ?, ?, ?, ?)")
    .run(nome, descricao, preco, categoria, estoque, imagem);

  return { id: Number(resultado.lastInsertRowid), nome, descricao, preco, categoria, estoque, imagem };
}

export function atualizar(id, { nome, descricao, preco, categoria, estoque, imagem }) {
  db.prepare("UPDATE produtos SET nome = ?, descricao = ?, preco = ?, categoria = ?, estoque = ?, imagem = ? WHERE id = ?")
    .run(nome, descricao, preco, categoria, estoque, imagem, id);

  return { id, nome, descricao, preco, categoria, estoque, imagem };
}

export function remover(id) {
  db.prepare("DELETE FROM itens_carrinho WHERE produto_id = ?").run(id);
  db.prepare("DELETE FROM produtos WHERE id = ?").run(id);
}

export function baixarEstoque(id, quantidade) {
  db.prepare("UPDATE produtos SET estoque = estoque - ? WHERE id = ?").run(quantidade, id);
}
