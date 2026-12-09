
"use server";

import { redirect } from "next/navigation";
import { criarSessao, encerrarSessao } from "@/lib/session";
import { conferirLogin } from "@/lib/api";

export type ResultadoLogin = {
  erro?: string;
};

export async function fazerLogin(
  _estado: ResultadoLogin,
  formulario: FormData
): Promise<ResultadoLogin> {
  const email = String(formulario.get("email") ?? "").trim();
  const senha = String(formulario.get("senha") ?? "");

  if (!email || !senha) {
    return { erro: "Informe seu e-mail e sua senha." };
  }

  try {
    const pessoa = await conferirLogin(email, senha);

    if (!pessoa) {
      return { erro: "E-mail ou senha não conferem." };
    }

    await criarSessao(pessoa);

    redirect(pessoa.papel === "empresa" ? "/empresas" : "/vagas");
  } catch (erro) {
    if (
      erro &&
      typeof erro === "object" &&
      "digest" in erro &&
      typeof erro.digest === "string" &&
      erro.digest.startsWith("NEXT_REDIRECT")
    ) {
      throw erro;
    }

    return {
      erro: "Não foi possível realizar o login. Tente novamente.",
    };
  }
}

export async function fazerLogout() {
  await encerrarSessao();
  redirect("/login");
}
