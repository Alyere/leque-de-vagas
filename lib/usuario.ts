import { auth } from "@/auth";
import { pessoaApi } from "@/lib/api";

export async function usuarioAtual() {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;
  return (await pessoaApi(id)) ?? null;
}
