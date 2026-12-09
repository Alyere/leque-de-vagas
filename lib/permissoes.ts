
import { redirect } from "next/navigation";
import { obterSessao } from "@/lib/session";

// Exigir que o usuário esteja autenticado
export async function exigirLogin() {
  const pessoa = await obterSessao();

  if (!pessoa) {
    redirect("/login");
  }

  return pessoa;
}

// Exigir que o usuário seja uma empresa
export async function exigirEmpresa() {
  const pessoa = await exigirLogin();

  if (pessoa.papel !== "empresa" || !pessoa.empresaSlug) {
    redirect("/vagas");
  }

  return pessoa;
}
