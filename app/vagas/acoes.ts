"use server";

import { revalidatePath, updateTag } from "next/cache";
import { arquivarVaga, desarquivarVaga, buscarVaga } from "@/lib/api";
import { podeEditarVaga } from "@/lib/permissoes";
import { usuarioAtual } from "@/lib/usuario";

export async function arquivar(dados: FormData): Promise<void> {
  const id = String(dados.get("id") ?? "");

  if (!id) {
    return;
  }
  const pessoa = await usuarioAtual();
  const vaga = await buscarVaga(id);
  if (!pessoa || !vaga || !podeEditarVaga(pessoa, vaga)) return;
  const gravou = await arquivarVaga(id);
  if (!gravou.ok) return;
  updateTag("vagas");
  revalidatePath("/vagas");
}

export async function desarquivar(dados: FormData): Promise<void> {
  const id = String(dados.get("id") ?? "");
  const pessoa = await usuarioAtual();
  const vaga = id ? await buscarVaga(id) : undefined;
  if (!pessoa || !vaga || !podeEditarVaga(pessoa, vaga)) return;
  const gravou = await desarquivarVaga(id);
  if (!gravou.ok) return;
  updateTag("vagas");
  revalidatePath("/vagas");
  revalidatePath("/painel");
}
