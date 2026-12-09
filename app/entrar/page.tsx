import Link from "next/link";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";
import { redirect } from "next/navigation";

export default async function EntrarPage({ searchParams }: { searchParams: Promise<{ erro?: string }> }) {
  const { erro } = await searchParams;
  async function entrar(dados: FormData) {
    "use server";
    try { await signIn("credentials", { email: dados.get("email"), senha: dados.get("senha"), redirectTo: "/painel" }); }
    catch (e) { if (e instanceof AuthError) redirect("/entrar?erro=credenciais"); throw e; }
  }
  return <main><h1>Entrar</h1>{erro ? <p className="vaga-erro" role="alert">E-mail ou senha não conferem.</p> : null}<form action={entrar} className="vaga-form">
    <div className="vaga-field"><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
    <div className="vaga-field"><label htmlFor="senha">Senha</label><input id="senha" name="senha" type="password" autoComplete="current-password" required /></div>
    <button type="submit">Entrar</button><p>Não tem conta? <Link href="/cadastro">Cadastre-se</Link></p>
  </form></main>;
}
