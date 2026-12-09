
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre · Leque de Vagas",
  description: "Conheça o projeto Leque de Vagas.",
};

export default function Sobre() {
  return (
    <main className="pagina-sobre">
      <section className="sobre-hero">
        <span className="sobre-etiqueta">CONHEÇA O PROJETO</span>

        <h1>
          Sobre o <span>Leque de Vagas</span>
        </h1>

        <p>
          Um espaço criado para aproximar talentos e oportunidades,
          conectando pessoas ao mercado de trabalho.
        </p>
      </section>

      <section className="sobre-conteudo">
        <h2>Nosso propósito</h2>

        <p>
          O Leque de Vagas nasceu com a proposta de facilitar o acesso
          a oportunidades profissionais, reunindo vagas e empresas em
          um único lugar.
        </p>

        <p>
          Acreditamos que encontrar uma oportunidade pode ser mais
          simples quando as informações estão organizadas e acessíveis.
          Por isso, buscamos aproximar candidatos e empresas de maneira
          prática e intuitiva.
        </p>
      </section>

      <style>{`
        .pagina-sobre {
          width: min(100% - 40px, 1100px);
          margin: 0 auto;
          padding: 70px 0;
          color: var(--foreground);
        }

        .sobre-hero {
          padding: 65px 45px;
          border: 1px solid var(--border);
          border-radius: 28px;
          background: var(--surface);
          box-shadow: var(--shadow-violet);
          text-align: center;
        }

        .sobre-etiqueta {
          color: var(--pink-light);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .sobre-hero h1 {
          margin: 22px 0;
          font-size: clamp(36px, 6vw, 58px);
          line-height: 1.1;
        }

        .sobre-hero h1 span {
          color: var(--pink);
        }

        .sobre-hero > p {
          max-width: 650px;
          margin: 0 auto;
          color: var(--text-muted);
          font-size: 17px;
          line-height: 1.8;
        }

        .sobre-conteudo {
          max-width: 780px;
          margin: 55px auto 0;
          line-height: 1.9;
        }

        .sobre-conteudo h2 {
          margin-bottom: 20px;
          font-size: 28px;
        }

        .sobre-conteudo p {
          margin-bottom: 18px;
          color: var(--text-muted);
          font-size: 16px;
        }

        @media (max-width: 600px) {
          .pagina-sobre {
            padding: 35px 0;
          }

          .sobre-hero {
            padding: 45px 22px;
          }
        }
      `}</style>
    </main>
  );
}
