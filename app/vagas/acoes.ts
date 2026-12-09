
"use server";

import { revalidatePath } from "next/cache";
import {
  buscarVaga,
  arquivarVaga,
  desarquivarVaga as reativarVaga,
} from "@/lib/api";
import { exigirEmpresa } from "@/lib/permissoes";

export async function arquivar(dados: FormData): Promise<void> {
  const id = String(dados.get("id") ?? "");

  if (!id) return;

  const empresa = await exigirEmpresa();
  const vaga = await buscarVaga(id);

  if (!vaga || vaga.empresaSlug !== empresa.empresaSlug) {
    return;
  }

  const resultado = await arquivarVaga(id);

  if (resultado.ok) {
    revalidatePath("/vagas");
    revalidatePath("/empresas/painel");
    revalidatePath(`/empresas/${empresa.empresaSlug}`);
  }
}

export async function desarquivar(dados: FormData): Promise<void> {
  const id = String(dados.get("id") ?? "");

  if (!id) return;

  const empresa = await exigirEmpresa();
  const vaga = await buscarVaga(id);

  if (!vaga || vaga.empresaSlug !== empresa.empresaSlug) {
    return;
  }

  const resultado = await reativarVaga(id);

  if (resultado.ok) {
    revalidatePath("/vagas");
    revalidatePath("/empresas/painel");
    revalidatePath(`/empresas/${empresa.empresaSlug}`);
  }
}
