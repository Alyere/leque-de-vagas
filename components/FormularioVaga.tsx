
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { criarVagaDaEmpresa } from "@/app/vagas/empresa-actions";

export default function FormularioVaga() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [aberto, setAberto] = useState(false);

  async function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const elementoFormulario = evento.currentTarget;
    const formulario = new FormData(elementoFormulario);

    setCarregando(true);
    setErro("");

    try {
      const resultado = await criarVagaDaEmpresa(formulario);

      if (resultado.erro) {
        setErro(resultado.erro);
        return;
      }

      elementoFormulario.reset();
      setAberto(false);
      router.refresh();
    } catch {
      setErro("Não foi possível cadastrar a vaga. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="mt-6">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
      >
        {aberto ? "Cancelar" : "+ Cadastrar vaga"}
      </button>

      {aberto && (
        <form
          onSubmit={handleSubmit}
          className="mt-5 space-y-5 rounded-2xl border border-neutral-200 bg-white p-6"
        >
          <h2 className="text-xl font-semibold text-neutral-900">
            Nova oportunidade
          </h2>

          <div>
            <label htmlFor="titulo" className="mb-2 block text-sm font-medium">
              Título da vaga
            </label>
            <input
              id="titulo"
              name="titulo"
              required
              placeholder="Ex.: Desenvolvedor Front-end Júnior"
              className="w-full rounded-lg border border-neutral-300 px-4 py-3"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="area" className="mb-2 block text-sm font-medium">
                Área
              </label>
              <input
                id="area"
                name="area"
                required
                placeholder="Ex.: Front-end"
                className="w-full rounded-lg border border-neutral-300 px-4 py-3"
              />
            </div>

            <div>
              <label
                htmlFor="senioridade"
                className="mb-2 block text-sm font-medium"
              >
                Senioridade
              </label>
              <select
                id="senioridade"
                name="senioridade"
                required
                className="w-full rounded-lg border border-neutral-300 px-4 py-3"
              >
                <option value="">Selecione</option>
                <option value="Estágio">Estágio</option>
                <option value="Júnior">Júnior</option>
                <option value="Pleno">Pleno</option>
                <option value="Sênior">Sênior</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="local" className="mb-2 block text-sm font-medium">
              Localidade
            </label>
            <input
              id="local"
              name="local"
              required
              placeholder="Ex.: Remoto, Híbrido ou João Pessoa"
              className="w-full rounded-lg border border-neutral-300 px-4 py-3"
            />
          </div>

          <div>
            <label
              htmlFor="descricao"
              className="mb-2 block text-sm font-medium"
            >
              Descrição da vaga
            </label>
            <textarea
              id="descricao"
              name="descricao"
              required
              rows={5}
              placeholder="Descreva as atividades e os requisitos da oportunidade..."
              className="w-full rounded-lg border border-neutral-300 px-4 py-3"
            />
          </div>

          <label className="flex items-center gap-3 text-sm text-neutral-700">
            <input
              type="checkbox"
              name="aceitaIniciante"
              className="h-4 w-4"
            />
            Esta vaga aceita candidatos iniciantes?
          </label>

          {erro && (
            <p className="text-sm text-red-600" role="alert">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-50"
          >
            {carregando ? "Publicando..." : "Publicar vaga"}
          </button>
        </form>
      )}
    </section>
  );
}
