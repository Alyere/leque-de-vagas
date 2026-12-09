
import { updateTag } from "next/cache";

const API =
  "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/leque-de-vagas";

// Tipos compartilhados
export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  autorId?: string | null;
  publicadaEm?: string;
  arquivada?: boolean;
};

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Papel = "candidata" | "empresa";

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: Papel;
  empresaSlug: string | null;
};

export type NovaVaga = {
  titulo: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  autorId?: string | null;
};

export type NovaCandidatura = {
  nome: string;
  email: string;
  habilidades: string[];
  pessoaId: string;
};

export type Candidatura = {
  id: string;
  vagaId: string;
  pessoaId: string;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string;
};

export type Gravou<T> =
  | { ok: true; dado: T }
  | {
      ok: false;
      status: number;
      erros: Record<string, string>;
      mensagem: string;
    };

// Consultar dados (GET)
async function ler<T>(
  caminho: string,
  etiqueta: string
): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: {
      revalidate: 60,
      tags: [etiqueta],
    },
  });

  if (resposta.status === 404) return undefined;

  if (!resposta.ok) {
    throw new Error(`GET ${caminho} respondeu ${resposta.status}`);
  }

  return resposta.json();
}

// Enviar dados (POST, PUT, PATCH e DELETE)
async function gravar<T>(
  metodo: string,
  caminho: string,
  corpo?: unknown
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
  });

  if (resposta.status >= 500) {
    throw new Error(`${metodo} ${caminho} respondeu ${resposta.status}`);
  }

  if (resposta.status === 204) {
    return { ok: true, dado: null as T };
  }

  const lido = await resposta.json();

  if (resposta.ok) {
    return { ok: true, dado: lido };
  }

  return {
    ok: false,
    status: resposta.status,
    erros: lido.campos ?? {},
    mensagem: lido.erro,
  };
}

// Consultar todas as vagas, inclusive as arquivadas
export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas?arquivada=todas", "vagas")) ?? [];
}

// Consultar uma vaga pelo ID
export async function buscarVaga(
  id: string
): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

// Consultar todas as empresas
export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

// Consultar uma empresa pelo slug
export async function buscarEmpresa(
  slug: string
): Promise<Empresa | undefined> {
  return ler<Empresa>(
    `/empresas/${encodeURIComponent(slug)}`,
    "empresas"
  );
}

// Cadastrar uma empresa
export async function cadastrarEmpresa(
  dados: Empresa
): Promise<Gravou<Empresa>> {
  const resultado = await gravar<Empresa>("POST", "/empresas", dados);

  if (resultado.ok) {
    updateTag("empresas");
  }

  return resultado;
}

// Editar o perfil de uma empresa
export async function guardarEmpresa(
  dados: Empresa
): Promise<Gravou<Empresa>> {
  const resultado = await gravar<Empresa>(
    "PUT",
    `/empresas/${encodeURIComponent(dados.slug)}`,
    {
      nome: dados.nome,
      sobre: dados.sobre,
      site: dados.site,
    }
  );

  if (resultado.ok) {
    updateTag("empresas");
    updateTag("vagas");
  }

  return resultado;
}

// Consultar uma pessoa pelo ID, sem utilizar cache
export async function buscarPessoa(
  id: string
): Promise<Pessoa | undefined> {
  const resposta = await fetch(
    `${API}/pessoas/${encodeURIComponent(id)}`,
    { cache: "no-store" }
  );

  if (resposta.status === 404) return undefined;

  if (!resposta.ok) {
    throw new Error(`GET /pessoas/${id} respondeu ${resposta.status}`);
  }

  return resposta.json();
}

// Cadastrar uma nova vaga
export async function cadastrarVaga(
  dados: NovaVaga
): Promise<Gravou<Vaga>> {
  const resultado = await gravar<Vaga>("POST", "/vagas", dados);

  if (resultado.ok) {
    updateTag("vagas");
  }

  return resultado;
}

// Arquivar uma vaga
export async function arquivarVaga(
  id: string
): Promise<Gravou<Vaga>> {
  const resultado = await gravar<Vaga>(
    "PATCH",
    `/vagas/${encodeURIComponent(id)}`,
    { arquivada: true }
  );

  if (resultado.ok) {
    updateTag("vagas");
  }

  return resultado;
}

// Desarquivar uma vaga
export async function desarquivarVaga(
  id: string
): Promise<Gravou<Vaga>> {
  const resultado = await gravar<Vaga>(
    "PATCH",
    `/vagas/${encodeURIComponent(id)}`,
    { arquivada: false }
  );

  if (resultado.ok) {
    updateTag("vagas");
  }

  return resultado;
}

// Editar uma vaga existente
export async function editarVaga(
  id: string,
  dados: NovaVaga
): Promise<Gravou<Vaga>> {
  const resultado = await gravar<Vaga>(
    "PUT",
    `/vagas/${encodeURIComponent(id)}`,
    dados
  );

  if (resultado.ok) {
    updateTag("vagas");
  }

  return resultado;
}

// Enviar candidatura para uma vaga
export async function candidatarVaga(
  vagaId: string,
  dados: NovaCandidatura
): Promise<Gravou<Candidatura>> {
  const resultado = await gravar<Candidatura>(
    "POST",
    `/vagas/${encodeURIComponent(vagaId)}/candidaturas`,
    dados
  );

  if (resultado.ok) {
    updateTag("candidaturas");
  }

  return resultado;
}

// Consultar candidaturas recebidas em uma vaga
export async function listarCandidaturas(
  vagaId: string
): Promise<Candidatura[]> {
  return (
    (await ler<Candidatura[]>(
      `/vagas/${encodeURIComponent(vagaId)}/candidaturas`,
      "candidaturas"
    )) ?? []
  );
}

// Conferir login pela API
export async function conferirLogin(
  email: string,
  senha: string
): Promise<Pessoa | undefined> {
  const resultado = await gravar<Pessoa>(
    "POST",
    "/sessoes",
    { email, senha }
  );

  if (!resultado.ok) {
    if (resultado.status === 401) return undefined;
    throw new Error(resultado.mensagem || "Erro ao realizar login.");
  }

  return resultado.dado;
}
