
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { exigirEmpresa } from "@/lib/permissoes";
import { criarVaga } from "./acoes";

export default async function NovaVaga() {
  await exigirEmpresa();

  return (
    <>
      <h1 className="vaga-page-title">Nova Vaga</h1>

      <FormularioDeVaga
        acao={criarVaga}
        botao="Publicar"
        enviando="Publicando…"
      />
    </>
  );
}
