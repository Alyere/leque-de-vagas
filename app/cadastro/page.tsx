import Link from "next/link";
import { redirect } from "next/navigation";
import { gravarApi } from "@/lib/api";
import { signIn } from "@/auth";

export default async function CadastroPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  async function cadastrar(dados: FormData) {
    "use server";
    const nome = String(dados.get("nome") ?? "").trim();
    const email = String(dados.get("email") ?? "").trim();
    const senha = String(dados.get("senha") ?? "");
    if (nome.length < 3 || nome.length > 80 || senha.length < 8 || senha.length > 72) redirect("/cadastro?erro=dados");
    const criada = await gravarApi<{ id: string }>("POST", "/pessoas", { nome, email, senha });
    if (!criada.ok) redirect(`/cadastro?erro=${encodeURIComponent(criada.mensagem)}`);
    await signIn("credentials", { email, senha, redirectTo: "/painel" });
    redirect("/painel");
  }
  return <main><h1>Criar conta de candidata</h1>{erro ? <p className="vaga-erro" role="alert">{erro === "dados" ? "Confira seu nome e senha (8 a 72 caracteres)." : erro}</p> : null}<form action={cadastrar} className="vaga-form">
    <div className="vaga-field"><label htmlFor="nome">Nome</label><input id="nome" name="nome" autoComplete="name" minLength={3} maxLength={80} required /></div>
    <div className="vaga-field"><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
    <div className="vaga-field"><label htmlFor="senha">Senha</label><input id="senha" name="senha" type="password" autoComplete="new-password" minLength={8} maxLength={72} required /></div>
    <button type="submit">Criar conta</button><p>Já tem uma conta? <Link href="/entrar">Entre</Link></p>
  </form></main>;
}
