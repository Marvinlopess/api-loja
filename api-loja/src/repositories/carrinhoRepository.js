import db from "../database/conexao.js";

export function listarItens(usuarioId) {
  return db
    .prepare(`
      SELECT p.id AS produtoId, p.nome, p.preco, p.imagem, p.estoque, i.quantidade
      FROM itens_carrinho i
      JOIN produtos p ON p.id = i.produto_id
      WHERE i.usuario_id = ?
      ORDER BY p.id
    `)
    .all(usuarioId);
}

export function buscarItem(usuarioId, produtoId) {
  return db
    .prepare("SELECT * FROM itens_carrinho WHERE usuario_id = ? AND produto_id = ?")
    .get(usuarioId, produtoId) ?? null;
}

export function adicionarItem(usuarioId, produtoId, quantidade) {
  db.prepare("INSERT INTO itens_carrinho (usuario_id, produto_id, quantidade) VALUES (?, ?, ?)")
    .run(usuarioId, produtoId, quantidade);
}

export function atualizarQuantidade(usuarioId, produtoId, quantidade) {
  db.prepare("UPDATE itens_carrinho SET quantidade = ? WHERE usuario_id = ? AND produto_id = ?")
    .run(quantidade, usuarioId, produtoId);
}

export function removerItem(usuarioId, produtoId) {
  db.prepare("DELETE FROM itens_carrinho WHERE usuario_id = ? AND produto_id = ?")
    .run(usuarioId, produtoId);
}

export function esvaziar(usuarioId) {
  db.prepare("DELETE FROM itens_carrinho WHERE usuario_id = ?").run(usuarioId);
}
