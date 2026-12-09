
import { exigirEmpresa } from "@/lib/permissoes";
import { listarVagas, listarCandidaturas } from "@/lib/api";
import FormularioVaga from "@/components/FormularioVaga";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { arquivar, desarquivar } from "@/app/vagas/acoes";

const estilos = `
.painel-empresa {
  display: grid;
  grid-template-columns: 1fr;
  gap: 30px;
  align-items: start;
}

.painel-hero {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 40px;
  padding: 28px;
  border: 1px solid var(--border);
  border-radius: 24px;
  background: linear-gradient(180deg, #110914 0%, #0a0710 100%);
  box-shadow: var(--shadow-violet);
}

.painel-glow {
  position: absolute;
  bottom: -10%;
  left: -20%;
  width: 80%;
  height: 50%;
  background: radial-gradient(ellipse, rgba(255, 46, 138, 0.2), transparent 70%);
  filter: blur(40px);
  pointer-events: none;
}

.painel-conteudo {
  display: flex;
  flex-direction: column;
  gap: 30px;
  min-width: 0;
}

.painel-secao {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: 20px;
  background: var(--surface);
}

.painel-secao h2 {
  margin: 0;
  font-family: 'Clash Display', sans-serif;
  font-size: 1.6rem;
  color: var(--foreground);
}

.painel-descricao {
  margin: 6px 0 0;
  color: var(--text-muted);
  line-height: 1.6;
}

.painel-vagas-lista {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

.painel-vaga {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: 16px;
  background: var(--surface);
  transition: border-color .25s ease, box-shadow .25s ease;
}

.painel-vaga:hover {
  border-color: color-mix(in srgb, var(--pink-light) 40%, var(--border));
  box-shadow: var(--shadow-pink);
}

.painel-vaga-topo {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.painel-vaga h3 {
  margin: 0;
  font-family: 'Clash Display', sans-serif;
  font-size: 1.4rem;
  color: var(--foreground);
}

.painel-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.painel-tag {
  padding: 4px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  background: rgba(0,0,0,.3);
  color: var(--text-muted);
  font-size: .85rem;
}

.painel-status {
  padding: 5px 12px;
  border: 1px solid color-mix(in srgb, var(--pink-light) 40%, transparent);
  border-radius: 999px;
  background: color-mix(in srgb, var(--pink-light) 12%, transparent);
  color: var(--pink-light);
  font-size: .8rem;
  white-space: nowrap;
}

.painel-status-arquivada {
  border-color: rgba(180,180,180,.25);
  background: rgba(180,180,180,.08);
  color: var(--text-muted);
}

.painel-candidaturas {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
}

.painel-candidaturas-titulo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--foreground);
  font-weight: 600;
}

.painel-contador {
  display: inline-grid;
  min-width: 28px;
  height: 28px;
  padding: 0 8px;
  place-items: center;
  border-radius: 999px;
  border: 1px solid color-mix(in srgb, var(--pink-light) 40%, transparent);
  background: color-mix(in srgb, var(--pink-light) 12%, transparent);
  color: var(--pink-light);
  font-size: .85rem;
}

.painel-candidatura {
  padding: 16px;
  border: 1px solid var(--border);
  border-radius: 12px;
  background: rgba(0,0,0,.2);
}

.painel-candidatura strong {
  color: var(--foreground);
}

.painel-candidatura p {
  margin: 5px 0 0;
  color: var(--text-muted);
  font-size: .9rem;
  line-height: 1.6;
}

.painel-habilidades {
  margin-top: 10px !important;
}

.painel-habilidades span {
  color: var(--pink-light);
  font-weight: 600;
}

.painel-vazio {
  padding: 30px 24px;
  border: 1px dashed color-mix(in srgb, var(--pink-light) 30%, var(--border));
  border-radius: 16px;
  color: var(--text-muted);
  text-align: center;
  line-height: 1.6;
}

.painel-acoes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border);
}

.painel-arquivar-form {
  position: relative;
  z-index: 1;
  margin: 0;
  padding: 0 !important;
  border: 0 !important;
  border-radius: 0 !important;
  background: transparent !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}

.painel-arquivar {
  min-height: 36px;
  padding: 7px 14px;
  border: 1px solid var(--border);
  border-radius: 6px;
  background: transparent;
  color: var(--text-muted);
  font: inherit;
  font-size: .85rem;
  cursor: pointer;
}

.painel-arquivar:hover {
  border-color: var(--border-hover);
  color: var(--pink-light);
}

.painel-desarquivar {
  min-height: 36px;
  padding: 7px 14px;
  border: 1px solid rgba(139, 200, 150, .35);
  border-radius: 6px;
  background: rgba(100, 200, 120, .07);
  color: #9bd5a5;
  font: inherit;
  font-size: .85rem;
  cursor: pointer;
}

.painel-desarquivar:hover {
  background: rgba(100, 200, 120, .14);
}

@media (min-width: 960px) {
  .painel-empresa {
    grid-template-columns: minmax(280px, 350px) minmax(0, 1fr);
  }

  .painel-hero {
    position: sticky;
    top: 20px;
    min-height: 75vh;
    padding: 36px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .painel-vaga {
    transition: none;
  }
}
`;

export default async function PainelEmpresa() {
  const pessoa = await exigirEmpresa();
  const todasAsVagas = await listarVagas();

  const vagasDaEmpresa = todasAsVagas.filter(
    (vaga) => vaga.empresaSlug === pessoa.empresaSlug
  );

  const vagasComCandidaturas = await Promise.all(
    vagasDaEmpresa.map(async (vaga) => ({
      vaga,
      candidaturas: await listarCandidaturas(vaga.id),
    }))
  );

  return (
    <main>
      <style>{estilos}</style>

      <div className="painel-empresa">
        <aside className="painel-hero">
          <div className="painel-glow" aria-hidden="true" />

          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: 32,
                height: 32,
                display: "grid",
                placeItems: "center",
                borderRadius: 8,
                background: "var(--pink-light)",
                color: "#000",
                fontWeight: 700,
                fontSize: "1.2rem",
              }}
            >
              L
            </div>

            <span
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                fontFamily: "'Clash Display', sans-serif",
                color: "var(--foreground)",
              }}
            >
              Leque de Vagas
            </span>
          </div>

          <div style={{ position: "relative", zIndex: 1 }}>
            <p
              style={{
                margin: "0 0 14px",
                color: "var(--pink-light)",
                fontSize: ".85rem",
                fontWeight: 600,
                letterSpacing: ".12em",
                textTransform: "uppercase",
              }}
            >
              Área da empresa
            </p>

            <h1
              style={{
                margin: "0 0 16px",
                fontFamily: "'Clash Display', sans-serif",
                fontSize: "clamp(2rem, 4vw, 2.6rem)",
                lineHeight: 1.15,
                color: "var(--foreground)",
              }}
            >
              Gerencie suas
              <br />
              oportunidades.
            </h1>

            <p
              style={{
                margin: 0,
                color: "var(--text-muted)",
                fontSize: "1.05rem",
                lineHeight: 1.6,
              }}
            >
              Olá, {pessoa.nome}! Publique vagas, acompanhe candidaturas e
              organize as oportunidades da sua empresa.
            </p>
          </div>

          <div
            style={{
              position: "relative",
              zIndex: 1,
              paddingTop: 20,
              borderTop: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontSize: ".9rem",
            }}
          >
            {vagasDaEmpresa.length}{" "}
            {vagasDaEmpresa.length === 1
              ? "vaga cadastrada"
              : "vagas cadastradas"}
          </div>
        </aside>

        <div className="painel-conteudo">
          <section className="painel-secao">
            <div>
              <h2>Publicar uma vaga</h2>
              <p className="painel-descricao">
                Preencha as informações para divulgar uma nova oportunidade.
              </p>
            </div>

            <FormularioVaga />
          </section>

          <section className="painel-secao">
            <div>
              <h2>Vagas cadastradas</h2>
              <p className="painel-descricao">
                Acompanhe suas oportunidades e as pessoas interessadas.
              </p>
            </div>

            {vagasDaEmpresa.length === 0 ? (
              <div className="painel-vazio">
                Sua empresa ainda não possui vagas cadastradas.
                Publique sua primeira oportunidade acima.
              </div>
            ) : (
              <div className="painel-vagas-lista">
                {vagasComCandidaturas.map(({ vaga, candidaturas }) => (
                  <article key={vaga.id} className="painel-vaga">
                    <div className="painel-vaga-topo">
                      <h3>{vaga.titulo}</h3>

                      <span
                        className={`painel-status ${
                          vaga.arquivada ? "painel-status-arquivada" : ""
                        }`}
                      >
                        {vaga.arquivada ? "Arquivada" : "Publicada"}
                      </span>
                    </div>

                    <div className="painel-tags">
                      <span className="painel-tag">{vaga.area}</span>
                      <span className="painel-tag">{vaga.senioridade}</span>
                      <span className="painel-tag">{vaga.local}</span>

                      {vaga.aceitaIniciante && (
                        <span className="painel-tag">
                          Aceita iniciante
                        </span>
                      )}
                    </div>

                    <p className="painel-descricao">{vaga.descricao}</p>

                    <div className="painel-candidaturas">
                      <div className="painel-candidaturas-titulo">
                        Candidaturas
                        <span className="painel-contador">
                          {candidaturas.length}
                        </span>
                      </div>

                      {candidaturas.length === 0 ? (
                        <p className="painel-descricao">
                          Ainda não há candidaturas para esta vaga.
                        </p>
                      ) : (
                        <div className="painel-vagas-lista">
                          {candidaturas.map((candidatura) => (
                            <div
                              key={candidatura.id}
                              className="painel-candidatura"
                            >
                              <strong>{candidatura.nome}</strong>
                              <p>{candidatura.email}</p>

                              <p className="painel-habilidades">
                                <span>Habilidades: </span>
                                {(candidatura.habilidades ?? []).join(", ") ||
                                  "Não informado"}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="painel-acoes">
                      {vaga.arquivada ? (
                        <form
                          action={desarquivar}
                          className="painel-arquivar-form"
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={vaga.id}
                          />

                          <BotaoDeEnviar
                            className="painel-desarquivar"
                            pendingText="Desarquivando…"
                          >
                            Desarquivar vaga
                          </BotaoDeEnviar>
                        </form>
                      ) : (
                        <form
                          action={arquivar}
                          className="painel-arquivar-form"
                        >
                          <input
                            type="hidden"
                            name="id"
                            value={vaga.id}
                          />

                          <BotaoDeEnviar
                            className="painel-arquivar"
                            pendingText="Arquivando…"
                          >
                            Arquivar vaga
                          </BotaoDeEnviar>
                        </form>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
