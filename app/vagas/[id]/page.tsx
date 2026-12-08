
import Link from "next/link";
import { notFound } from "next/navigation";
import { buscarVaga } from "@/lib/api";

import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import FormularioCandidatura from "@/components/FormularioCandidatura";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function DetalhesVagaPage({ params }: PageProps) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga || vaga.arquivada) {
    notFound();
  }

  return (
    <main className="max-w-3xl mx-auto px-4 py-10">
      <nav className="mb-6">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← Voltar para vagas
        </Link>
      </nav>

      <header className="border-b border-neutral-200 pb-6 mb-6">
        <span className="text-xs font-semibold px-2 py-1 rounded bg-neutral-100 text-neutral-700 mr-2">
          {vaga.area}
        </span>
        <span className="text-xs px-2 py-1 rounded bg-neutral-100 text-neutral-600">
          {vaga.senioridade}
        </span>

        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mt-3 mb-2">
          {vaga.titulo}
        </h1>

        <div className="flex flex-wrap items-center gap-2 text-neutral-600 text-sm">
          <span>{vaga.empresa}</span>
          <span>·</span>
          <span>{vaga.local}</span>
          <span>·</span>
          <Link
            href={`/empresas/${vaga.empresaSlug}`}
            className="text-blue-600 hover:underline font-medium"
          >
            Ver página da empresa →
          </Link>
        </div>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-neutral-900 mb-3">
          Descrição da vaga
        </h2>
        <DescricaoDaVaga texto={vaga.descricao} />
      </section>

      <section className="mb-8 rounded-xl border border-neutral-200 p-5">
        <h2 className="text-lg font-semibold mb-3">
          Gostou desta oportunidade?
        </h2>

        <p className="text-sm text-neutral-600 mb-4">
          Envie sua candidatura e mostre suas habilidades para a empresa.
        </p>

        <FormularioCandidatura vagaId={vaga.id} />
      </section>

      <footer className="pt-6 border-t border-neutral-200 flex items-center justify-between">
        <BotaoCopiarLink />
      </footer>
    </main>
  );
}
