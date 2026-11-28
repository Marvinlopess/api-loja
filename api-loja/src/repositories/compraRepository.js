import db from "../database/conexao.js";

const mapearItem = (linha) => ({
  produtoId: linha.produto_id,
  nome: linha.nome,
  preco: linha.preco,
  imagem: linha.imagem,
  quantidade: linha.quantidade,
  subtotal: linha.preco * linha.quantidade,
});

function mapearCompra(linha) {
  const itens = db
    .prepare("SELECT * FROM itens_compra WHERE compra_id = ?")
    .all(linha.id)
    .map(mapearItem);

  return {
    id: linha.id,
    usuarioId: linha.usuario_id,
    itens,
    quantidadeTotal: linha.quantidade_total,
    total: linha.total,
    formaPagamento: linha.forma_pagamento,
    status: linha.status,
    criadaEm: linha.criada_em,
  };
}

export function criar(compra) {
  const resultado = db
    .prepare(`
      INSERT INTO compras (usuario_id, quantidade_total, total, forma_pagamento, status, criada_em)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .run(compra.usuarioId, compra.quantidadeTotal, compra.total, compra.formaPagamento, compra.status, compra.criadaEm);

  const compraId = Number(resultado.lastInsertRowid);
  const inserirItem = db.prepare(`
    INSERT INTO itens_compra (compra_id, produto_id, nome, preco, imagem, quantidade)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  for (const item of compra.itens) {
    inserirItem.run(compraId, item.produtoId, item.nome, item.preco, item.imagem, item.quantidade);
  }

  return buscarPorId(compraId, compra.usuarioId);
}

export function listarPorUsuario(usuarioId) {
  return db
    .prepare("SELECT * FROM compras WHERE usuario_id = ? ORDER BY id DESC")
    .all(usuarioId)
    .map(mapearCompra);
}

export function buscarPorId(id, usuarioId) {
  const linha = db
    .prepare("SELECT * FROM compras WHERE id = ? AND usuario_id = ?")
    .get(id, usuarioId);

  return linha ? mapearCompra(linha) : null;
}
