export class Compra {
  constructor({ usuarioId, itens, formaPagamento }) {
    if (!Array.isArray(itens) || itens.length === 0) {
      throw new Error("Seu carrinho tá vazio, coloca algum produto antes de finalizar.");
    }

    this.usuarioId = usuarioId;
    this.itens = itens;
    this.formaPagamento = formaPagamento;
    this.quantidadeTotal = 0;
    this.total = 0;
    for (const item of itens) {
      this.quantidadeTotal += item.quantidade;
      this.total += item.preco * item.quantidade;
    }
    this.status = "confirmada";
    this.criadaEm = new Date().toISOString();
  }
}
