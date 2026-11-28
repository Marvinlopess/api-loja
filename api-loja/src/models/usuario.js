export class Usuario {
  constructor({ nome, email, senha }) {
    if (typeof nome !== "string" || nome.trim() === "") {
      throw new Error("Faltou o nome.");
    }
    if (typeof email !== "string" || !email.includes("@")) {
      throw new Error("Esse e-mail não tá certo, confere aí.");
    }
    if (typeof senha !== "string" || senha.length < 6) {
      throw new Error("A senha precisa ter pelo menos 6 caracteres.");
    }

    this.nome = nome.trim();
    this.email = email.trim().toLowerCase();
    this.senha = senha;
  }
}
