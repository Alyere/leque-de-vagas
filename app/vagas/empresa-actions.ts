
"use server";

import { exigirEmpresa } from "@/lib/permissoes";
import { cadastrarVaga } from "@/lib/api";

export type ResultadoAcao = {
  erro?: string;
  sucesso?: boolean;
};

export async function criarVagaDaEmpresa(
  formulario: FormData
): Promise<ResultadoAcao> {
  const pessoa = await exigirEmpresa();

  const titulo = String(formulario.get("titulo") ?? "").trim();
  const area = String(formulario.get("area") ?? "").trim();
  const senioridade = String(formulario.get("senioridade") ?? "").trim();
  const local = String(formulario.get("local") ?? "").trim();
  const descricao = String(formulario.get("descricao") ?? "").trim();
  const aceitaIniciante = formulario.get("aceitaIniciante") === "on";

  if (!titulo || !area || !senioridade || !local || !descricao) {
    return { erro: "Preencha todos os campos obrigatórios." };
  }

  try {
    const resultado = await cadastrarVaga({
      titulo,
      empresaSlug: pessoa.empresaSlug!,
      area,
      senioridade,
      local,
      aceitaIniciante,
      descricao,
      autorId: pessoa.id,
    });

    if (!resultado.ok) {
      return {
        erro: resultado.mensagem || "Não foi possível cadastrar a vaga.",
      };
    }

    return { sucesso: true };
  } catch {
    return {
      erro: "Erro ao conectar com o servidor. Tente novamente.",
    };
  }
}
