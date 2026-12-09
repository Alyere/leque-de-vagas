
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { buscarPessoa, type Pessoa } from "@/lib/api";

const COOKIE_NAME = "leque_session";
const DURACAO_SESSAO = 7 * 24 * 60 * 60 * 1000;

function obterChave(): Uint8Array {
  const segredo = process.env.SESSION_SECRET;

  if (!segredo) {
    throw new Error("SESSION_SECRET não foi configurada.");
  }

  return new TextEncoder().encode(segredo);
}

// Criar uma sessão para o usuário
export async function criarSessao(pessoa: Pessoa) {
  const expiracao = new Date(Date.now() + DURACAO_SESSAO);

  const token = await new SignJWT({ id: pessoa.id })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(obterChave());

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: expiracao,
    path: "/",
  });
}

// Recuperar sessão e consultar os dados atuais na API
export async function obterSessao(): Promise<Pessoa | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, obterChave());

    if (typeof payload.id !== "string") return null;

    const pessoa = await buscarPessoa(payload.id);

    if (
      !pessoa ||
      !pessoa.id ||
      !pessoa.nome ||
      !pessoa.email ||
      (pessoa.papel !== "candidata" && pessoa.papel !== "empresa")
    ) {
      return null;
    }

    return pessoa;
  } catch {
    return null;
  }
}

// Encerrar a sessão
export async function encerrarSessao() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}
