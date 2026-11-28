import { Compra } from "../models/compra.js";
import * as compraRepository from "../repositories/compraRepository.js";
import * as carrinhoRepository from "../repositories/carrinhoRepository.js";
import * as produtoRepository from "../repositories/produtoRepository.js";
import * as formaPagamentoRepository from "../repositories/formaPagamentoRepository.js";
import { conferirEstoque } from "./carrinhoLogic.js";

export function finalizar(usuarioId, { formaPagamento } = {}) {
  if (!formaPagamentoRepository.buscarPorId(String(formaPagamento ?? ""))) {
    const erro = new Error("Forma de pagamento inválida. Usa pix, cartao ou boleto.");
    erro.status = 400;
    throw erro;
  }

  const itens = carrinhoRepository.listarItens(usuarioId);
  const compra = new Compra({ usuarioId, itens, formaPagamento });

  for (const item of itens) {
    conferirEstoque(item, item.quantidade);
  }

  for (const item of itens) {
    produtoRepository.baixarEstoque(item.produtoId, item.quantidade);
  }

  const compraSalva = compraRepository.criar(compra);
  carrinhoRepository.esvaziar(usuarioId);

  return compraSalva;
}

export function listar(usuarioId) {
  return compraRepository.listarPorUsuario(usuarioId);
}

export function buscarPorId(id, usuarioId) {
  const compra = compraRepository.buscarPorId(Number(id), usuarioId);

  if (!compra) {
    const erro = new Error("Compra não encontrada.");
    erro.status = 404;
    throw erro;
  }

  return compra;
}
