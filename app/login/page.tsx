
"use client";

import { useActionState } from "react";
import { fazerLogin } from "@/app/vagas/actions";

const estadoInicial = {
  erro: "",
};

const estilos = `
.login-pagina {
  position: relative;
  display: grid;
  min-height: 100svh;
  place-items: center;
  overflow: hidden;
  padding: 48px 20px;
  isolation: isolate;
}

.login-luz {
  position: absolute;
  z-index: -1;
  width: 600px;
  height: 500px;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background:
    radial-gradient(ellipse, rgba(139, 47, 214, .13), transparent 65%),
    radial-gradient(ellipse, rgba(255, 46, 138, .09), transparent 70%);
  filter: blur(35px);
  pointer-events: none;
}

.login-cartao {
  position: relative;
  width: 100%;
  max-width: 460px;
  padding: 42px;
  border: 1px solid var(--border);
  border-radius: 24px;
  background: linear-gradient(
    145deg,
    rgba(25, 15, 31, .96),
    rgba(10, 7, 16, .96)
  );
  box-shadow: var(--shadow-violet);
}

.login-cabecalho {
  margin-bottom: 34px;
  text-align: center;
}

.login-marca {
  display: inline-grid;
  width: 46px;
  height: 46px;
  margin-bottom: 20px;
  place-items: center;
  border: 1px solid rgba(255, 46, 138, .4);
  border-radius: 14px;
  background: rgba(255, 46, 138, .1);
  color: var(--pink-light);
  font-family: 'Clash Display', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  box-shadow: 0 0 25px rgba(255, 46, 138, .12);
}

.login-titulo {
  margin: 0;
  color: var(--foreground);
  font-family: 'Clash Display', sans-serif;
  font-size: 2.25rem;
  line-height: 1.15;
}

.login-subtitulo {
  margin: 12px 0 0;
  color: var(--text-muted);
  font-size: .95rem;
  line-height: 1.7;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 21px;
  width: 100%;
  margin: 0;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

.login-campo {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.login-campo label {
  color: var(--foreground);
  font-size: .9rem;
  font-weight: 600;
}

.login-campo input {
  width: 100%;
  min-height: 52px;
  padding: 13px 16px;
  border: 1px solid var(--border) !important;
  border-radius: 11px;
  outline: none;
  background: rgba(0, 0, 0, .3) !important;
  color: var(--foreground) !important;
  font: inherit;
  font-size: .95rem;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.login-campo input::placeholder {
  color: var(--text-muted);
  opacity: .75;
}

.login-campo input:focus {
  border-color: var(--pink-light) !important;
  box-shadow: 0 0 0 3px rgba(255, 46, 138, .12);
}

.login-erro {
  margin: 0;
  padding: 13px 15px;
  border: 1px solid rgba(255, 90, 110, .3);
  border-radius: 10px;
  background: rgba(255, 90, 110, .08);
  color: #ff929e;
  font-size: .9rem;
  line-height: 1.5;
}

.login-botao {
  width: 100%;
  min-height: 52px;
  margin-top: 3px;
  padding: 13px 20px;
  border: 1px solid var(--pink-light) !important;
  border-radius: 999px;
  background: var(--pink-light) !important;
  color: #100812 !important;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease, box-shadow .2s ease, opacity .2s ease;
}

.login-botao:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-pink);
}

.login-botao:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.login-rodape {
  margin: 25px 0 0;
  color: var(--text-muted);
  font-size: .8rem;
  text-align: center;
}

@media (max-width: 520px) {
  .login-cartao {
    padding: 30px 23px;
  }

  .login-titulo {
    font-size: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .login-campo input,
  .login-botao {
    transition: none;
  }
}
`;

export default function LoginPage() {
  const [estado, acao, carregando] = useActionState(
    fazerLogin,
    estadoInicial
  );

  return (
    <main className="login-pagina">
      <style>{estilos}</style>

      <div className="login-luz" aria-hidden="true" />

      <section className="login-cartao">
        <div className="login-cabecalho">
          <div className="login-marca" aria-hidden="true">
            L
          </div>

          <h1 className="login-titulo">
            Leque de Vagas
          </h1>

          <p className="login-subtitulo">
            Entre na sua conta para encontrar oportunidades
            ou gerenciar suas vagas.
          </p>
        </div>

        <form action={acao} className="login-form">
          <div className="login-campo">
            <label htmlFor="email">
              E-mail
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="seu@email.com"
              autoComplete="email"
              required
            />
          </div>

          <div className="login-campo">
            <label htmlFor="senha">
              Senha
            </label>

            <input
              id="senha"
              name="senha"
              type="password"
              placeholder="Digite sua senha"
              autoComplete="current-password"
              required
            />
          </div>

          {estado.erro && (
            <p className="login-erro" role="alert">
              {estado.erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="login-botao"
          >
            {carregando ? "Entrando..." : "Entrar na minha conta"}
          </button>
        </form>

        <p className="login-rodape">
          Leque de Vagas · Conectando talentos e oportunidades.
        </p>
      </section>
    </main>
  );
}
