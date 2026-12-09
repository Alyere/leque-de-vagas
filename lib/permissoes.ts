import type { Pessoa, Vaga } from "@/lib/tipos";

export function podePublicar(pessoa?: Pessoa | null): pessoa is Pessoa {
  return pessoa?.papel === "empresa" && Boolean(pessoa.empresaSlug);
}

export function podeEditarVaga(pessoa: Pessoa | null | undefined, vaga: Vaga) {
  return Boolean(pessoa && pessoa.papel === "empresa" && vaga.autorId === pessoa.id);
}

export function podeEditarEmpresa(pessoa: Pessoa | null | undefined, slug: string) {
  return pessoa?.papel === "empresa" && pessoa.empresaSlug === slug;
}

export function podeCandidatar(pessoa?: Pessoa | null): pessoa is Pessoa {
  return pessoa?.papel === "candidata";
}

export function podeDesistir(pessoa: Pessoa | null | undefined, pessoaId: string) {
  return pessoa?.papel === "candidata" && pessoa.id === pessoaId;
}
