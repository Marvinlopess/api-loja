import * as catalogoLogic from "../logic/catalogoLogic.js";

export function listarCategorias(request, response) {
  return response.status(200).json(catalogoLogic.listarCategorias());
}

export function listarFormasPagamento(request, response) {
  return response.status(200).json(catalogoLogic.listarFormasPagamento());
}
