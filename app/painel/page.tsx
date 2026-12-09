import Link from "next/link";
import { auth, signOut } from "@/auth";
import { notFound, redirect } from "next/navigation";
import { listarVagas, listarVagasArquivadas, pessoaApi, gravarApi, candidaturasDaPessoa } from "@/lib/api";
import { podeEditarVaga } from "@/lib/permissoes";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { revalidatePath, updateTag } from "next/cache";
import BotaoApagarConta, { type EstadoDaConta } from "@/components/BotaoApagarConta";

export default async function PainelPage() {
  const sessao = await auth();
  if (!sessao?.user?.id) redirect("/entrar");
  const pessoa = await pessoaApi(sessao.user.id);
  if (!pessoa) notFound();
  const pessoaId = pessoa.id;
  const candidaturas = pessoa.papel === "candidata" ? await candidaturasDaPessoa(pessoa.id) : [];
  const vagas = pessoa.papel === "empresa" ? await listarVagas() : [];
  const arquivadas = pessoa.papel === "empresa" ? await listarVagasArquivadas() : [];
  async function desistir(dados: FormData) {
    "use server";
    const atual = await auth();
    const id = String(dados.get("id") ?? "");
    if (!atual?.user?.id || atual.user.id !== pessoaId) return;
    const pessoaViva = await pessoaApi(atual.user.id);
    if (!pessoaViva || pessoaViva.papel !== "candidata") return;
    const proprias = await candidaturasDaPessoa(pessoaViva.id);
    if (!proprias.some((item) => item.id === id)) return;
    const apagou = await gravarApi<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
    if (apagou.ok) {
      updateTag("candidaturas");
      revalidatePath("/painel");
    }
  }
  async function apagarConta(_estado: EstadoDaConta): Promise<EstadoDaConta> {
    "use server";
    if (_estado.ok) return _estado;
    const atual = await auth();
    if (!atual?.user?.id) return { ok: false, erro: "Entre novamente para confirmar sua conta." };
    const pessoaViva = await pessoaApi(atual.user.id);
    if (!pessoaViva) return { ok: false, erro: "Esta conta não existe mais." };
    const resultado = await gravarApi<null>("DELETE", `/pessoas/${encodeURIComponent(pessoaViva.id)}`);
    if (!resultado.ok) return { ok: false, erro: resultado.mensagem };
    updateTag("pessoas");
    updateTag("candidaturas");
    await signOut({ redirectTo: "/" });
    return { ok: true };
  }
  const minhasVagas = [...vagas, ...arquivadas].filter((vaga) => podeEditarVaga(pessoa, vaga));
  return <main><h1>Painel de {pessoa.nome}</h1>
    <form action={async () => { "use server"; await signOut({ redirectTo: "/" }); }}><button type="submit">Sair</button></form>
    {pessoa.papel === "empresa" ? <><p>Vagas publicadas pela sua empresa.</p><Link href="/vagas/nova">Publicar vaga</Link>
      {minhasVagas.map((vaga) => <article key={vaga.id}><h2><Link href={`/vagas/${vaga.id}`}>{vaga.titulo}</Link></h2><Link href={`/vagas/${vaga.id}/editar`}>Editar</Link>
        <form action={vaga.arquivada ? desarquivar : arquivar}><input type="hidden" name="id" value={vaga.id}/><button type="submit">{vaga.arquivada ? "Desarquivar" : "Arquivar"}</button></form></article>)}</>
      : <><h2>Minhas candidaturas</h2>{candidaturas.map((c) => <article key={c.id}><h3>{c.vaga.titulo} · {c.vaga.empresa}</h3><form action={desistir}><input type="hidden" name="id" value={c.id}/><button type="submit">Desistir</button></form></article>)}</>}
    <section aria-labelledby="conta-titulo"><h2 id="conta-titulo">Conta</h2><BotaoApagarConta acao={apagarConta} /></section>
  </main>;
}
