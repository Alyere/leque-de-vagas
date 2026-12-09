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
  arquivada?: boolean;
  publicadaEm?: string;
};

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: "candidata" | "empresa";
  empresaSlug?: string | null;
};

export type Candidatura = {
  id: string;
  vagaId: string;
  pessoaId: string;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string;
  vaga: { id: string; titulo: string; empresa: string };
};

export type Numeros = {
  total: number;
  aceitamIniciante: number;
  arquivadas: number;
  porArea: Record<string, number>;
  porSenioridade: Record<string, number>;
};
