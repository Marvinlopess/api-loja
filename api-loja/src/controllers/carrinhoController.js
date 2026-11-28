import * as carrinhoLogic from "../logic/carrinhoLogic.js";

export function mostrar(request, response) {
  try {
    return response.status(200).json(carrinhoLogic.mostrar(request.usuario.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function adicionar(request, response) {
  try {
    const carrinho = carrinhoLogic.adicionar(request.usuario.id, request.body ?? {});
    return response.status(201).json(carrinho);
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function alterarQuantidade(request, response) {
  try {
    const carrinho = carrinhoLogic.alterarQuantidade(request.usuario.id, request.params.produtoId, request.body ?? {});
    return response.status(200).json(carrinho);
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function remover(request, response) {
  try {
    const carrinho = carrinhoLogic.remover(request.usuario.id, request.params.produtoId);
    return response.status(200).json(carrinho);
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function esvaziar(request, response) {
  try {
    return response.status(200).json(carrinhoLogic.esvaziar(request.usuario.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}
