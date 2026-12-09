"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { apagarVaga, buscarVaga, trocarVaga } from "@/lib/api";
import { EsquemaDaVaga } from "@/lib/esquemas";
import type { EstadoDaVaga } from "@/app/vagas/nova/acoes";
import { usuarioAtual } from "@/lib/usuario";
import { podeEditarVaga } from "@/lib/permissoes";

export async function editarVaga(
  id: string,
  estadoAnterior: EstadoDaVaga,
  dados: FormData
): Promise<EstadoDaVaga> {
  const valores = Object.fromEntries(dados);
  const pessoa = await usuarioAtual();
  const vaga = await buscarVaga(id);

  if (!vaga) {
    return {
      ok: false,
      erros: { geral: "Esta vaga não existe mais." },
      valores: valores as Record<string, string | number | boolean>,
    };
  }
  if (!pessoa || !podeEditarVaga(pessoa, vaga)) {
    return { ok: false, erros: { geral: "Só quem publicou esta vaga pode editar." }, valores: valores as Record<string, string | number | boolean> };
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

  const gravou = await trocarVaga(vaga.id, {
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

  updateTag("vagas");
  revalidatePath("/vagas");
  revalidatePath(`/vagas/${vaga.id}`);
  redirect(`/vagas/${vaga.id}`);
}

export async function apagar(
  id: string,
  estadoAnterior: EstadoDaVaga
): Promise<EstadoDaVaga> {
  void estadoAnterior;
  const pessoa = await usuarioAtual();
  const vaga = await buscarVaga(id);
  if (!vaga) {
    return {
      ok: false,
      erros: { geral: "Esta vaga não existe mais." },
      valores: {},
    };
  }
  if (!pessoa || !podeEditarVaga(pessoa, vaga)) {
    return { ok: false, erros: { geral: "Só quem publicou esta vaga pode apagar." }, valores: {} };
  }

  const gravou = await apagarVaga(vaga.id);
  if (!gravou.ok) {
    return {
      ok: false,
      erros: { geral: gravou.mensagem },
      valores: {},
    };
  }

  updateTag("vagas");
  revalidatePath("/vagas");
  redirect("/vagas");
}
