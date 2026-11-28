import * as produtoLogic from "../logic/produtoLogic.js";

export function listar(request, response) {
  try {
    return response.status(200).json(produtoLogic.listar(request.query));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function buscarPorId(request, response) {
  try {
    return response.status(200).json(produtoLogic.buscarPorId(request.params.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function criar(request, response) {
  try {
    return response.status(201).json(produtoLogic.criar(request.body ?? {}));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function atualizar(request, response) {
  try {
    return response.status(200).json(produtoLogic.atualizar(request.params.id, request.body ?? {}));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function remover(request, response) {
  try {
    return response.status(200).json(produtoLogic.remover(request.params.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}
