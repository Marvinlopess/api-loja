export class ItemCarrinho {
  constructor({ produtoId, quantidade = 1 }) {
    if (produtoId === undefined || produtoId === null || produtoId === "" || !Number.isInteger(Number(produtoId))) {
      throw new Error("O produtoId precisa ser um número.");
    }
    if (!Number.isInteger(quantidade) || quantidade < 1) {
      throw new Error("A quantidade precisa ser um número inteiro de 1 pra cima.");
    }

    this.produtoId = Number(produtoId);
    this.quantidade = quantidade;
  }
}
