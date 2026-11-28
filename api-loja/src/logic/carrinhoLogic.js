import { ItemCarrinho } from "../models/itemCarrinho.js";
import * as carrinhoRepository from "../repositories/carrinhoRepository.js";
import * as produtoLogic from "./produtoLogic.js";

export function conferirEstoque(produto, quantidade) {
  if (quantidade > produto.estoque) {
    const erro = new Error(`Estoque insuficiente: há ${produto.estoque} unidade(s) de "${produto.nome}".`);
    erro.status = 400;
    throw erro;
  }
}

function buscarItemDoCarrinho(usuarioId, produtoId) {
  const item = carrinhoRepository.buscarItem(usuarioId, produtoId);

  if (!item) {
    const erro = new Error("Esse produto não tá no seu carrinho.");
    erro.status = 404;
    throw erro;
  }

  return item;
}

export function mostrar(usuarioId) {
  const itens = carrinhoRepository.listarItens(usuarioId).map((item) => ({
    produtoId: item.produtoId,
    nome: item.nome,
    preco: item.preco,
    imagem: item.imagem,
    quantidade: item.quantidade,
    subtotal: item.preco * item.quantidade,
  }));

  let quantidadeTotal = 0;
  let total = 0;
  for (const item of itens) {
    quantidadeTotal += item.quantidade;
    total += item.subtotal;
  }

  return { usuarioId, itens, quantidadeTotal, total };
}

export function adicionar(usuarioId, body) {
  const item = new ItemCarrinho(body);
  const produto = produtoLogic.buscarPorId(item.produtoId);
  const existente = carrinhoRepository.buscarItem(usuarioId, item.produtoId);
  const novaQuantidade = existente ? existente.quantidade + item.quantidade : item.quantidade;

  conferirEstoque(produto, novaQuantidade);

  if (existente) {
    carrinhoRepository.atualizarQuantidade(usuarioId, item.produtoId, novaQuantidade);
  } else {
    carrinhoRepository.adicionarItem(usuarioId, item.produtoId, novaQuantidade);
  }

  return mostrar(usuarioId);
}

export function alterarQuantidade(usuarioId, produtoId, body) {
  const item = new ItemCarrinho({ produtoId, quantidade: body.quantidade ?? 0 });
  buscarItemDoCarrinho(usuarioId, item.produtoId);
  const produto = produtoLogic.buscarPorId(item.produtoId);

  conferirEstoque(produto, item.quantidade);
  carrinhoRepository.atualizarQuantidade(usuarioId, item.produtoId, item.quantidade);

  return mostrar(usuarioId);
}

export function remover(usuarioId, produtoId) {
  const item = new ItemCarrinho({ produtoId });
  buscarItemDoCarrinho(usuarioId, item.produtoId);
  carrinhoRepository.removerItem(usuarioId, item.produtoId);

  return mostrar(usuarioId);
}

export function esvaziar(usuarioId) {
  carrinhoRepository.esvaziar(usuarioId);

  return mostrar(usuarioId);
}
