import * as compraLogic from "../logic/compraLogic.js";

export function finalizar(request, response) {
  try {
    const compra = compraLogic.finalizar(request.usuario.id, request.body ?? {});
    return response.status(201).json(compra);
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function listar(request, response) {
  try {
    return response.status(200).json(compraLogic.listar(request.usuario.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}

export function buscarPorId(request, response) {
  try {
    return response.status(200).json(compraLogic.buscarPorId(request.params.id, request.usuario.id));
  } catch (error) {
    return response.status(error.status ?? 400).json({ erro: error.message });
  }
}
