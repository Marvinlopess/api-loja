export class Produto {
  constructor({ nome, descricao, preco, categoria, estoque, imagem }) {
    if (typeof nome !== "string" || nome.trim() === "") {
      throw new Error("Faltou o nome do produto.");
    }
    if (typeof descricao !== "string" || descricao.trim() === "") {
      throw new Error("Faltou a descrição do produto.");
    }
    if (!Number.isInteger(preco) || preco < 0) {
      throw new Error("O preço tem que ser em centavos, um número inteiro. Ex: 4990 é R$ 49,90.");
    }
    if (typeof categoria !== "string" || categoria.trim() === "") {
      throw new Error("Faltou a categoria do produto.");
    }
    if (!Number.isInteger(estoque) || estoque < 0) {
      throw new Error("O estoque tem que ser um número inteiro, 0 ou mais.");
    }
    if (typeof imagem !== "string" || imagem.trim() === "") {
      throw new Error("Faltou a imagem do produto.");
    }

    this.nome = nome.trim();
    this.descricao = descricao.trim();
    this.preco = preco;
    this.categoria = categoria.trim();
    this.estoque = estoque;
    this.imagem = imagem.trim();
  }
}
