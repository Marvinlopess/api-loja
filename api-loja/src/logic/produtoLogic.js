import { Produto } from "../models/produto.js";
import * as produtoRepository from "../repositories/produtoRepository.js";
import * as categoriaRepository from "../repositories/categoriaRepository.js";

function conferirCategoria(categoria) {
  if (!categoriaRepository.buscarPorId(categoria)) {
    const erro = new Error(`Não existe a categoria "${categoria}".`);
    erro.status = 400;
    throw erro;
  }
}

export function listar({ categoria, busca } = {}) {
  if (categoria) {
    conferirCategoria(String(categoria));
  }

  return produtoRepository.listar({
    categoria: categoria ? String(categoria) : "",
    busca: busca ? String(busca).trim() : "",
  });
}

export function buscarPorId(id) {
  const produto = produtoRepository.buscarPorId(Number(id));

  if (!produto) {
    const erro = new Error("Produto não encontrado.");
    erro.status = 404;
    throw erro;
  }

  return produto;
}

export function criar(body) {
  const produto = new Produto(body);
  conferirCategoria(produto.categoria);

  return produtoRepository.criar(produto);
}

export function atualizar(id, body) {
  const existente = buscarPorId(id);
  const produto = new Produto({ ...existente, ...body });
  conferirCategoria(produto.categoria);

  return produtoRepository.atualizar(existente.id, produto);
}

export function remover(id) {
  const existente = buscarPorId(id);
  produtoRepository.remover(existente.id);

  return { mensagem: `Produto "${existente.nome}" removido.` };
}
