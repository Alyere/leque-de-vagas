import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buscarVaga } from "@/lib/api";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import { apagar, editarVaga } from "./acoes";

export const metadata: Metadata = {
  title: "Editar vaga · Leque de Vagas",
};

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditarVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  if (!vaga) notFound();

  return (
    <>
      <h1 className="vaga-page-title">Editar Vaga</h1>
      <p>
        Publicada pela <strong>{vaga.empresa}</strong>.
      </p>

      <FormularioDeVaga
        acao={editarVaga.bind(null, vaga.id)}
        vaga={vaga}
        botao="Salvar alterações"
      />

      <hr style={{ margin: "2rem 0" }} />

      <h2>Apagar vaga</h2>
      <p>A vaga some do mural e não há como desfazer.</p>
      <BotaoDeApagar
        acao={apagar.bind(null, vaga.id)}
        pergunta={`Apagar "${vaga.titulo}"? Esta ação não tem volta.`}
      >
        Apagar a vaga
      </BotaoDeApagar>
    </>
  );
}