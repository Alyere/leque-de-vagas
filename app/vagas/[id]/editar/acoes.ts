
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  buscarVaga,
  editarVaga as atualizarVaga,
  arquivarVaga,
} from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import type { EstadoDaVaga } from "@/app/vagas/nova/acoes";
import { exigirEmpresa } from "@/lib/permissoes";

export async function editarVaga(
  id: string,
  estadoAnterior: EstadoDaVaga,
  dados: FormData
): Promise<EstadoDaVaga> {
  const valores = Object.fromEntries(dados);
  const empresa = await exigirEmpresa();
  const vaga = await buscarVaga(id);

  if (!vaga || vaga.empresaSlug !== empresa.empresaSlug) {
    return {
      ok: false,
      erros: { geral: "Esta vaga não existe ou não pertence à sua empresa." },
      valores: valores as Record<string, string | number | boolean>,
    };
  }

  const analise = EsquemaDaVaga.safeParse({
    ...valores,
    empresaSlug: vaga.empresaSlug,
  });

  if (!analise.success) {
    const erros = Object.fromEntries(
      analise.error.issues.map((erro) => [String(erro.path[0]), erro.message])
    ) as Record<string, string>;

    return {
      ok: false,
      erros,
      valores: valores as Record<string, string | number | boolean>,
    };
  }

  const gravou = await atualizarVaga(vaga.id, {
    ...analise.data,
    empresaSlug: vaga.empresaSlug,
  });

  if (!gravou.ok) {
    return {
      ok: false,
      erros: { ...gravou.erros, geral: gravou.mensagem },
      valores: valores as Record<string, string | number | boolean>,
    };
  }

  revalidatePath("/vagas");
  revalidatePath("/empresas/painel");
  revalidatePath(`/vagas/${vaga.id}`);

  redirect(`/vagas/${vaga.id}`);
}

export async function apagar(
  id: string,
  estadoAnterior: EstadoDaVaga
): Promise<EstadoDaVaga> {
  void estadoAnterior;

  const empresa = await exigirEmpresa();
  const vaga = await buscarVaga(id);

  if (!vaga || vaga.empresaSlug !== empresa.empresaSlug) {
    return {
      ok: false,
      erros: { geral: "Esta vaga não existe ou não pertence à sua empresa." },
      valores: {},
    };
  }

  const gravou = await arquivarVaga(vaga.id);

  if (!gravou.ok) {
    return {
      ok: false,
      erros: { geral: gravou.mensagem },
      valores: {},
    };
  }

  revalidatePath("/vagas");
  revalidatePath("/empresas/painel");

  redirect("/vagas");
}
