import type { Vaga, Empresa } from "@/lib/tipos";

const API_URL =
  "https://raw.githubusercontent.com/Gabriel-Amorim-dev/leque-de-vagas/main/dados";

const GITHUB_API =
  "https://api.github.com/repos/Gabriel-Amorim-dev/leque-de-vagas";

const criadas: Vaga[] = [];
const editadas = new Map<string, Vaga>();
const apagadas = new Set<string>();
const arquivadas = new Set<string>();
const empresasEditadas = new Map<string, Empresa>();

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
  const buscadas = await buscarVagasPublicadas();

  return [...criadas, ...buscadas]
    .filter((vaga) => !apagadas.has(vaga.id) && !arquivadas.has(vaga.id))
    .map((vaga) => editadas.get(vaga.id) ?? vaga);
}

export async function listarVagasArquivadas(): Promise<Vaga[]> {
  const buscadas = await buscarVagasPublicadas();

  return [...criadas, ...buscadas]
    .filter((vaga) => !apagadas.has(vaga.id) && arquivadas.has(vaga.id))
    .map((vaga) => editadas.get(vaga.id) ?? vaga);
}

export function arquivarVaga(id: string): void {
  arquivadas.add(id);
}

export function desarquivarVaga(id: string): void {
  arquivadas.delete(id);
}

export function guardarVaga(vaga: Vaga) {
  criadas.unshift(vaga);
}

export async function trocarVaga(
  id: string,
  dados: Omit<Vaga, "id" | "empresa">
): Promise<
  | { ok: true; dado: Vaga }
  | { ok: false; erros: Record<string, string>; mensagem: string }
> {
  const atual = await buscarVaga(id);
  if (!atual) {
    return { ok: false, erros: {}, mensagem: "Esta vaga não existe mais." };
  }

  const atualizada: Vaga = {
    ...atual,
    ...dados,
  };

  editadas.set(id, atualizada);
  return { ok: true, dado: atualizada };
}

export async function apagarVaga(
  id: string
): Promise<
  | { ok: true; dado: null }
  | { ok: false; erros: Record<string, string>; mensagem: string }
> {
  apagadas.add(id);
  arquivadas.delete(id);
  editadas.delete(id);
  return { ok: true, dado: null };
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  const vagas = await listarVagas();
  return vagas.find((vaga) => vaga.id === id);
}

export async function listarEmpresas(): Promise<Empresa[]> {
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
}

export function guardarEmpresa(empresa: Empresa): void {
  empresasEditadas.set(empresa.slug, empresa);
}

export async function buscarEmpresa(
  slug: string
): Promise<Empresa | undefined> {
  const empresas = await listarEmpresas();
  return empresas.find((empresa) => empresa.slug === slug);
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