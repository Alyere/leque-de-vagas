
"use client";

import { useActionState } from "react";
import { fazerLogin } from "@/app/vagas/actions";

const estadoInicial = {
  erro: "",
};

export default function LoginPage() {
  const [estado, acao, carregando] = useActionState(
    fazerLogin,
    estadoInicial
  );

  return (
    <main className="flex min-h-screen items-center justify-center bg-neutral-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-neutral-900">
            Leque de Vagas
          </h1>

          <p className="mt-2 text-neutral-500">
            Entre na sua conta para continuar.
          </p>
        </div>

        <form action={acao} className="space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-neutral-700"
            >
              E-mail
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="seu@email.com"
              required
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="senha"
              className="mb-2 block text-sm font-medium text-neutral-700"
            >
              Senha
            </label>

            <input
              id="senha"
              name="senha"
              type="password"
              placeholder="Digite sua senha"
              required
              className="w-full rounded-lg border border-neutral-300 px-4 py-3 outline-none focus:border-blue-500"
            />
          </div>

          {estado.erro && (
            <p className="text-sm text-red-600" role="alert">
              {estado.erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {carregando ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </main>
  );
}
