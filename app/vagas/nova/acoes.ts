"use server";

import { guardarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/usuario";
import { updateTag } from "next/cache";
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
  let vagaId: string;

  try {
    const pessoa = await usuarioAtual();
    if (!pessoa || pessoa.papel !== "empresa" || !pessoa.empresaSlug) {
      return { ok: false, erros: { geral: "Entre com uma conta de empresa para publicar." }, valores: {} };
    }
    const valores = Object.fromEntries(dados);
    const analise = EsquemaDaVaga.safeParse({ ...valores, empresaSlug: pessoa.empresaSlug });

    if (!analise.success) {
      const erros = Object.fromEntries(
        analise.error.issues.map((erro) => [String(erro.path[0]), erro.message]),
      ) as Record<string, string>;

      return {
        ok: false,
        erros,
        valores: valores as Record<string, string | number | boolean>,
      };
    }

    const vaga = {
      titulo: analise.data.titulo,
      empresaSlug: pessoa.empresaSlug,
      area: analise.data.area,
      senioridade: analise.data.senioridade,
      local: analise.data.local,
      aceitaIniciante: analise.data.aceitaIniciante,
      descricao: analise.data.descricao,
    };
    const gravou = await guardarVaga(vaga, pessoa.id);
    if (!gravou.ok) return { ok: false, erros: { ...gravou.erros, geral: gravou.mensagem }, valores: valores as Record<string, string | number | boolean> };
    vagaId = gravou.dado.id;
    updateTag("vagas");
    revalidatePath("/vagas");
  } catch (erro) {
    console.error("[acao] erro ao criar vaga:", erro);

    return {
      ok: false,
      erros: { geral: "Não foi possível criar a vaga. Tente novamente." },
      valores: Object.fromEntries(dados) as Record<string, string | number | boolean>,
    };
  }

  redirect(`/vagas/${vagaId}`);
}

