import { notFound } from "next/navigation";
import { buscarEmpresa } from "@/lib/api";
import FormularioEditarEmpresa from "./formulario";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { pessoaApi } from "@/lib/api";
import { podeEditarEmpresa } from "@/lib/permissoes";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EditarEmpresaPage({ params }: PageProps) {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);

  if (!empresa) {
    notFound();
  }
  const sessao = await auth();
  if (!sessao?.user?.id) redirect("/entrar");
  const pessoa = await pessoaApi(sessao.user.id);
  if (!podeEditarEmpresa(pessoa, slug)) return <main><p role="alert">Só a conta responsável por esta empresa pode editar o perfil.</p></main>;

  return (
    <main>
      <h1 className="vaga-page-title">Editar perfil da empresa</h1>
      <FormularioEditarEmpresa empresa={empresa} />
    </main>
  );
}
