import * as categoriaRepository from "../repositories/categoriaRepository.js";
import * as formaPagamentoRepository from "../repositories/formaPagamentoRepository.js";

export function listarCategorias() {
  return categoriaRepository.listar();
}

export function listarFormasPagamento() {
  return formaPagamentoRepository.listar();
}
