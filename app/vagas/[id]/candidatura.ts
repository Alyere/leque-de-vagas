"use server";

import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { auth } from "@/auth";
import { podeCandidatar } from "@/lib/permissoes";
import { pessoaApi, vagaDaEquipe, gravarApi } from "@/lib/api";
import { updateTag } from "next/cache";

export type ValoresDaCandidatura = {
  nome: string;
  email: string;
  habilidades: string;
};

export type EstadoDaCandidatura = {
  ok: boolean;
  mensagem: string;
  erros: Record<string, string>;
  valores: ValoresDaCandidatura;
};

export async function enviarCandidatura(
  estadoAnterior: EstadoDaCandidatura,
  dados: FormData,
): Promise<EstadoDaCandidatura> {
  const valores: ValoresDaCandidatura = {
    nome: "",
    email: "",
    habilidades: String(dados.get("habilidades") ?? ""),
  };
  const analise = EsquemaDaCandidatura.shape.habilidades.safeParse(valores.habilidades);

  if (!analise.success) {
    const erros = Object.fromEntries(
      analise.error.issues.map((erro) => [String(erro.path[0]), erro.message]),
    ) as Record<string, string>;

    return { ok: false, mensagem: "", erros, valores };
  }
  const sessao = await auth();
  const pessoa = sessao?.user?.id ? await pessoaApi(sessao.user.id) : null;
  if (!pessoa) return { ok: false, mensagem: "Entre como candidata para se candidatar.", erros: { geral: "Entre como candidata para se candidatar." }, valores };
  if (!podeCandidatar(pessoa)) return { ok: false, mensagem: "Somente candidatas podem enviar uma candidatura.", erros: { geral: "Somente candidatas podem enviar uma candidatura." }, valores };
  const vagaId = String(dados.get("vagaId") ?? "");
  const vaga = vagaId ? await vagaDaEquipe(vagaId) : null;
  if (!vaga) return { ok: false, mensagem: "Esta vaga não existe mais.", erros: { geral: "Esta vaga não existe mais." }, valores };
  const gravou = await gravarApi("POST", `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, {
    nome: pessoa.nome, email: pessoa.email, habilidades: analise.data, pessoaId: pessoa.id,
  });
  if (!gravou.ok) return { ok: false, mensagem: gravou.mensagem, erros: { ...gravou.erros, geral: gravou.mensagem }, valores };
  updateTag("candidaturas");

  return {
    ok: true,
    mensagem: `Candidatura enviada para ${vaga.titulo}.`,
    erros: {},
    valores: {
      nome: pessoa.nome,
      email: pessoa.email,
      habilidades: analise.data.join("\n"),
    },
  };
}
