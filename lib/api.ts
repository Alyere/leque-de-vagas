import type { Vaga, Empresa } from "@/lib/tipos";

const API_URL =
  "https://raw.githubusercontent.com/Gabriel-Amorim-dev/leque-de-vagas/main/dados";

// A API da turma é o armazenamento compartilhado em produção. O slug é o nome
// público deste repositório; chamadas de escrita são feitas apenas no servidor.
export const API_EQUIPE =
  "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas";

export type ResultadoApi<T> =
  | { ok: true; dado: T }
  | { ok: false; status?: number; erros: Record<string, string>; mensagem: string };

async function lerApi<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API_EQUIPE}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });
  if (resposta.status === 404) return undefined;
  if (!resposta.ok) throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  return resposta.json() as Promise<T>;
}

export async function gravarApi<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown,
): Promise<ResultadoApi<T>> {
  const resposta = await fetch(`${API_EQUIPE}${caminho}`, {
    method: metodo,
    headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });
  if (resposta.status >= 500) throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  if (resposta.status === 204) return { ok: true, dado: null as T };
  const dado = await resposta.json();
  if (resposta.ok) return { ok: true, dado: dado as T };
  return {
    ok: false,
    status: resposta.status,
    erros: (dado.campos ?? {}) as Record<string, string>,
    mensagem: String(dado.erro ?? "Não foi possível concluir a operação."),
  };
}

export async function pessoaApi(id: string) {
  return lerApi<import("@/lib/tipos").Pessoa>(`/pessoas/${encodeURIComponent(id)}`, "pessoas");
}

export async function candidaturasDaPessoa(id: string) {
  return (await lerApi<import("@/lib/tipos").Candidatura[]>(`/pessoas/${encodeURIComponent(id)}/candidaturas`, "candidaturas")) ?? [];
}

export async function vagasDaEquipe() {
  return (await lerApi<Vaga[]>("/vagas", "vagas")) ?? [];
}

export async function vagaDaEquipe(id: string) {
  return lerApi<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

export async function empresaDaEquipe(slug: string) {
  return lerApi<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

export async function empresasDaEquipe() {
  return (await lerApi<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function numerosDaEquipe() {
  return (await lerApi<import("@/lib/tipos").Numeros>("/numeros", "vagas")) ?? {
    total: 0, aceitamIniciante: 0, arquivadas: 0, porArea: {}, porSenioridade: {},
  };
}

const GITHUB_API =
  "https://api.github.com/repos/Gabriel-Amorim-dev/leque-de-vagas";

const CACHE = {
  next: {
    revalidate: 60,
    tags: ["vagas"],
  },
};

export async function buscarVagasPublicadas(): Promise<Vaga[]> {
  const resposta = await fetch(`${API_URL}/vagas.json`, CACHE);

  if (!resposta.ok) {
    throw new Error(`Erro ao listar vagas ${resposta.status}`);
  }

  const dados = await resposta.json();
  return Array.isArray(dados) ? dados : dados.vagas;
}

export async function listarVagas(): Promise<Vaga[]> {
  return vagasDaEquipe();
}

export async function listarVagasArquivadas(): Promise<Vaga[]> {
  return (await lerApi<Vaga[]>("/vagas?arquivada=true", "vagas")) ?? [];
}

export async function arquivarVaga(id: string) {
  return gravarApi<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

export async function desarquivarVaga(id: string) {
  return gravarApi<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: false });
}

export async function guardarVaga(vaga: Omit<Vaga, "id" | "empresa">, autorId: string) {
  return gravarApi<Vaga>("POST", "/vagas", { ...vaga, autorId });
}

export async function trocarVaga(
  id: string,
  dados: Omit<Vaga, "id" | "empresa">
): Promise<ResultadoApi<Vaga>> {
  const atual = await vagaDaEquipe(id);
  if (!atual) {
    return { ok: false, erros: {}, mensagem: "Esta vaga não existe mais." };
  }

  const atualizada: Vaga = {
    ...atual,
    ...dados,
  };

  return gravarApi<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, {
    titulo: atualizada.titulo,
    area: atualizada.area,
    senioridade: atualizada.senioridade,
    local: atualizada.local,
    aceitaIniciante: atualizada.aceitaIniciante,
    descricao: atualizada.descricao,
  });
}

export async function apagarVaga(
  id: string
): Promise<ResultadoApi<null>> {
  return gravarApi<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return vagaDaEquipe(id);
}

export async function listarEmpresas(): Promise<Empresa[]> {
  return empresasDaEquipe();
  /*
  const resposta = await fetch(`${API_URL}/empresas.json`, {
    next: {
      revalidate: 3600,
      tags: ["empresas"],
    },
  });

  if (!resposta.ok) {
    throw new Error(`Erro ao listar empresas ${resposta.status}`);
  }

  const dados = await resposta.json();
  const arrayEmpresas = Array.isArray(dados) ? dados : dados.empresas;

  if (!Array.isArray(arrayEmpresas)) {
    throw new Error(
      "Formato inválido de empresas.json: esperado um array de empresas."
    );
  }

  return arrayEmpresas.map(
    (empresa: Empresa) => empresasEditadas.get(empresa.slug) ?? empresa
  );
  */
}

export async function guardarEmpresa(empresa: Empresa) {
  return gravarApi<Empresa>("PUT", `/empresas/${encodeURIComponent(empresa.slug)}`, {
    nome: empresa.nome, sobre: empresa.sobre, site: empresa.site,
  });
}

export async function buscarEmpresa(
  slug: string
): Promise<Empresa | undefined> {
  return empresaDaEquipe(slug);
}

export async function buscarUltimaAtualizacaoVagas(): Promise<string> {
  const resposta = await fetch(
    `${GITHUB_API}/commits?path=dados/vagas.json&per_page=1`,
    {
      headers: {
        Accept: "application/vnd.github+json",
      },
      next: {
        revalidate: 60,
        tags: ["vagas"],
      },
    }
  );

  if (!resposta.ok) {
    throw new Error(
      `Erro ao buscar atualização das vagas: ${resposta.status}`
    );
  }

  const commits = await resposta.json();

  if (!commits.length) {
    throw new Error("Nenhum commit encontrado para vagas.json");
  }

  return commits[0].commit.committer.date;
}
