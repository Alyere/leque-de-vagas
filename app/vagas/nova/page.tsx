import FormularioDeVaga from "@/components/FormularioDeVaga";
import { listarEmpresas } from "@/lib/api";
import { criarVaga } from "./acoes";

export default async function NovaVaga() {
  const empresas = await listarEmpresas();

  return (
    <>
      <h1 className="vaga-page-title">Nova Vaga</h1>
      <FormularioDeVaga
        acao={criarVaga}
        empresas={empresas}
        botao="Publicar"
        enviando="Publicando…"
      />
    </>
  );
}