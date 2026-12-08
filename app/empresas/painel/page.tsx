
import { exigirEmpresa } from "@/lib/permissoes";
import { listarVagas } from "@/lib/api";
import FormularioVaga from "@/components/FormularioVaga";

export default async function PainelEmpresa() {
  const pessoa = await exigirEmpresa();
  const todasAsVagas = await listarVagas();

  const vagasDaEmpresa = todasAsVagas.filter(
    (vaga) => vaga.empresaSlug === pessoa.empresaSlug
  );

  return (
    <main className="min-h-screen bg-neutral-50 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-3xl font-bold text-neutral-900">
          Painel da empresa
        </h1>

        <p className="mt-2 text-neutral-600">
          Olá, {pessoa.nome}! Bem-vinda ao seu espaço de gerenciamento.
        </p>

        <FormularioVaga />

        <section className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-neutral-900">
            Vagas cadastradas
          </h2>

          {vagasDaEmpresa.length === 0 ? (
            <p className="mt-6 text-neutral-500">
              Sua empresa ainda não possui vagas cadastradas.
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {vagasDaEmpresa.map((vaga) => (
                <article
                  key={vaga.id}
                  className="rounded-xl border border-neutral-200 p-5"
                >
                  <h3 className="text-lg font-semibold text-neutral-900">
                    {vaga.titulo}
                  </h3>

                  <p className="mt-1 text-sm text-neutral-500">
                    {vaga.area} · {vaga.senioridade} · {vaga.local}
                  </p>

                  <p className="mt-3 text-sm text-neutral-600">
                    {vaga.descricao}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
