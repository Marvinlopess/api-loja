import db from "../database/conexao.js";

export function listar() {
  return db.prepare("SELECT * FROM formas_pagamento ORDER BY rowid").all();
}

export function buscarPorId(id) {
  return db.prepare("SELECT * FROM formas_pagamento WHERE id = ?").get(id) ?? null;
}
