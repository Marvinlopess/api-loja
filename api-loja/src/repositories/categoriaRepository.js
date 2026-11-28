import db from "../database/conexao.js";

export function listar() {
  return db.prepare("SELECT * FROM categorias ORDER BY rowid").all();
}

export function buscarPorId(id) {
  return db.prepare("SELECT * FROM categorias WHERE id = ?").get(id) ?? null;
}
