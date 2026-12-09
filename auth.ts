import NextAuth, { type NextAuthConfig } from "next-auth";
import type { Session, User } from "next-auth";
import type { JWT } from "next-auth/jwt";
import Credentials from "next-auth/providers/credentials";
import { API_EQUIPE } from "@/lib/api";

const config: NextAuthConfig = {
  session: { strategy: "jwt" },
  pages: { signIn: "/entrar" },
  providers: [
    Credentials({
      credentials: { email: {}, senha: {} },
      async authorize(credentials) {
        const resposta = await fetch(`${API_EQUIPE}/sessoes`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: credentials.email, senha: credentials.senha }),
        });
        if (!resposta.ok) return null;
        return resposta.json();
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }: { token: JWT; user?: User }) {
      if (user) {
        token.id = user.id;
        token.papel = (user as typeof user & { papel?: string }).papel;
        token.empresaSlug = (user as typeof user & { empresaSlug?: string }).empresaSlug;
      }
      return token;
    },
    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.id = String(token.id ?? "");
        session.user.papel = token.papel === "empresa" ? "empresa" : "candidata";
        session.user.empresaSlug = typeof token.empresaSlug === "string" ? token.empresaSlug : null;
      }
      return session;
    },
  },
};

export const { handlers, auth, signIn, signOut } = NextAuth(config);
