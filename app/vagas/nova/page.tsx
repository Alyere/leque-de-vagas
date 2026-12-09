import FormularioDeVaga from "@/components/FormularioDeVaga";
import { criarVaga } from "./acoes";
import { auth } from "@/auth";
import { pessoaApi } from "@/lib/api";
import { redirect } from "next/navigation";

export default async function NovaVaga() {
  const sessao = await auth();
  if (!sessao?.user?.id) redirect("/entrar");
  const pessoa = await pessoaApi(sessao.user.id);
  if (pessoa?.papel !== "empresa" || !pessoa.empresaSlug) {
    return <main><h1 className="vaga-page-title">Nova vaga</h1><p role="alert">Somente contas de empresa podem publicar vagas.</p></main>;
  }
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
