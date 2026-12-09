
"use server";

import { cadastrarVaga } from "@/lib/api";
import { exigirEmpresa } from "@/lib/permissoes";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export type EstadoDaVaga = {
  ok: boolean;
  erros: Record<string, string>;
  valores: Record<string, string | number | boolean>;
};

export async function criarVaga(
  estadoAnterior: EstadoDaVaga,
  dados: FormData,
): Promise<EstadoDaVaga> {
  const valores = Object.fromEntries(dados);

  try {
    const empresa = await exigirEmpresa();

    const analise = EsquemaDaVaga.safeParse({
      ...valores,
      empresaSlug: empresa.empresaSlug,
    });

    if (!analise.success) {
      const erros = Object.fromEntries(
        analise.error.issues.map((erro) => [
          String(erro.path[0]),
          erro.message,
        ]),
      ) as Record<string, string>;

      return {
        ok: false,
        erros,
        valores: valores as Record<string, string | number | boolean>,
      };
    }

    const resultado = await cadastrarVaga({
      ...analise.data,
      empresaSlug: empresa.empresaSlug!,
      autorId: empresa.id,
    });

    if (!resultado.ok) {
      return {
        ok: false,
        erros: { ...resultado.erros, geral: resultado.mensagem },
        valores: valores as Record<string, string | number | boolean>,
      };
    }

    revalidatePath("/vagas");
    revalidatePath("/empresas/painel");

    redirect(`/vagas/${resultado.dado.id}`);
  } catch (erro) {
    if (erro instanceof Error && erro.message === "NEXT_REDIRECT") {
      throw erro;
    }

    console.error("[acao] erro ao criar vaga:", erro);

    return {
      ok: false,
      erros: { geral: "Não foi possível criar a vaga. Tente novamente." },
      valores: valores as Record<string, string | number | boolean>,
    };
  }
}
