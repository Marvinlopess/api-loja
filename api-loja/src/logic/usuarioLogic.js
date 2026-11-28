import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Usuario } from "../models/usuario.js";
import * as usuarioRepository from "../repositories/usuarioRepository.js";

export async function cadastrar(body) {
  const usuario = new Usuario(body);

  if (usuarioRepository.buscarPorEmail(usuario.email)) {
    const erro = new Error("Esse e-mail já tá cadastrado.");
    erro.status = 409;
    throw erro;
  }

  const senhaHash = await bcrypt.hash(usuario.senha, 10);

  return usuarioRepository.criar({ nome: usuario.nome, email: usuario.email, senhaHash });
}

export async function login({ email, senha } = {}) {
  const usuario = usuarioRepository.buscarPorEmail(String(email ?? "").trim().toLowerCase());
  const senhaConfere = usuario && (await bcrypt.compare(String(senha ?? ""), usuario.senha));

  if (!senhaConfere) {
    const erro = new Error("E-mail ou senha errados.");
    erro.status = 401;
    throw erro;
  }

  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome },
    process.env.JWT_SECRET,
    { expiresIn: "1h" },
  );

  return {
    token,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
  };
}
