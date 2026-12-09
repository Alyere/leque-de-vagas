
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { criarVagaDaEmpresa } from "@/app/vagas/empresa-actions";

const estilos = `
.formulario-vaga-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.formulario-vaga-abrir {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  align-self: flex-start;
  min-height: 46px;
  padding: 12px 20px;
  border: 1px solid var(--pink-light);
  border-radius: 10px;
  background: var(--pink-light);
  color: #100812;
  font-weight: 700;
  cursor: pointer;
  transition: transform .2s ease, box-shadow .2s ease;
}

.formulario-vaga-abrir:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-pink);
}

.formulario-vaga {
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  margin: 0;
  padding: 24px !important;
  border: 1px solid var(--border) !important;
  border-radius: 16px !important;
  background: rgba(10, 7, 16, .65) !important;
  box-shadow: none !important;
  backdrop-filter: blur(12px) !important;
}

.formulario-vaga-titulo {
  margin: 0;
  color: var(--foreground);
  font-family: 'Clash Display', sans-serif;
  font-size: 1.35rem;
}

.formulario-vaga-campo {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.formulario-vaga-campo label,
.formulario-vaga-checkbox {
  color: var(--foreground);
  font-size: .9rem;
  font-weight: 600;
}

.formulario-vaga-campo input,
.formulario-vaga-campo select,
.formulario-vaga-campo textarea {
  width: 100%;
  min-height: 46px;
  padding: 12px 14px;
  border: 1px solid var(--border) !important;
  border-radius: 9px;
  outline: none;
  background: rgba(0, 0, 0, .35) !important;
  color: var(--foreground) !important;
  font: inherit;
  font-size: .92rem;
  transition: border-color .2s ease, box-shadow .2s ease;
}

.formulario-vaga-campo textarea {
  min-height: 130px;
  resize: vertical;
  line-height: 1.6;
}

.formulario-vaga-campo input::placeholder,
.formulario-vaga-campo textarea::placeholder {
  color: var(--text-muted);
  opacity: .8;
}

.formulario-vaga-campo input:focus,
.formulario-vaga-campo select:focus,
.formulario-vaga-campo textarea:focus {
  border-color: var(--pink-light) !important;
  box-shadow: 0 0 0 3px rgba(255, 46, 138, .12);
}

.formulario-vaga-campo select option {
  background: #110914;
  color: var(--foreground);
}

.formulario-vaga-grade {
  display: grid;
  grid-template-columns: 1fr;
  gap: 18px;
}

.formulario-vaga-checkbox {
  display: flex;
  align-items: center;
  gap: 11px;
  font-weight: 400;
  cursor: pointer;
}

.formulario-vaga-checkbox input {
  width: 17px;
  height: 17px;
  accent-color: var(--pink-light);
  cursor: pointer;
}

.formulario-vaga-erro {
  margin: 0;
  padding: 12px 14px;
  border: 1px solid rgba(255, 90, 110, .3);
  border-radius: 9px;
  background: rgba(255, 90, 110, .08);
  color: #ff929e;
  font-size: .9rem;
}

.formulario-vaga-publicar {
  align-self: flex-start;
  min-height: 44px;
  padding: 11px 20px;
  border: 1px solid var(--pink-light);
  border-radius: 9px;
  background: var(--pink-light);
  color: #100812;
  font-weight: 700;
  cursor: pointer;
  transition: opacity .2s ease, transform .2s ease;
}

.formulario-vaga-publicar:hover:not(:disabled) {
  transform: translateY(-2px);
}

.formulario-vaga-publicar:disabled {
  opacity: .5;
  cursor: not-allowed;
}

@media (min-width: 640px) {
  .formulario-vaga-grade {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .formulario-vaga-abrir,
  .formulario-vaga-publicar {
    transition: none;
  }
}
`;

export default function FormularioVaga() {
  const router = useRouter();
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [aberto, setAberto] = useState(false);

  async function handleSubmit(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const elementoFormulario = evento.currentTarget;
    const formulario = new FormData(elementoFormulario);

    setCarregando(true);
    setErro("");

    try {
      const resultado = await criarVagaDaEmpresa(formulario);

      if (resultado.erro) {
        setErro(resultado.erro);
        return;
      }

      elementoFormulario.reset();
      setAberto(false);
      router.refresh();
    } catch {
      setErro("Não foi possível cadastrar a vaga. Tente novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <section className="formulario-vaga-container">
      <style>{estilos}</style>

      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        className="formulario-vaga-abrir"
      >
        {aberto ? "Cancelar cadastro" : "+ Cadastrar vaga"}
      </button>

      {aberto && (
        <form onSubmit={handleSubmit} className="formulario-vaga">
          <h2 className="formulario-vaga-titulo">
            Nova oportunidade
          </h2>

          <div className="formulario-vaga-campo">
            <label htmlFor="titulo">Título da vaga</label>
            <input
              id="titulo"
              name="titulo"
              required
              placeholder="Ex.: Desenvolvedor Front-end Júnior"
            />
          </div>

          <div className="formulario-vaga-grade">
            <div className="formulario-vaga-campo">
              <label htmlFor="area">Área</label>
              <input
                id="area"
                name="area"
                required
                placeholder="Ex.: Front-end"
              />
            </div>

            <div className="formulario-vaga-campo">
              <label htmlFor="senioridade">Senioridade</label>
              <select
                id="senioridade"
                name="senioridade"
                required
                defaultValue=""
              >
                <option value="" disabled>
                  Selecione
                </option>
                <option value="Estágio">Estágio</option>
                <option value="Júnior">Júnior</option>
                <option value="Pleno">Pleno</option>
                <option value="Sênior">Sênior</option>
              </select>
            </div>
          </div>

          <div className="formulario-vaga-campo">
            <label htmlFor="local">Localidade</label>
            <input
              id="local"
              name="local"
              required
              placeholder="Ex.: Remoto, Híbrido ou João Pessoa"
            />
          </div>

          <div className="formulario-vaga-campo">
            <label htmlFor="descricao">Descrição da vaga</label>
            <textarea
              id="descricao"
              name="descricao"
              required
              rows={5}
              placeholder="Descreva as atividades e os requisitos da oportunidade..."
            />
          </div>

          <label className="formulario-vaga-checkbox">
            <input
              type="checkbox"
              name="aceitaIniciante"
            />
            Esta vaga aceita candidatos iniciantes?
          </label>

          {erro && (
            <p className="formulario-vaga-erro" role="alert">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="formulario-vaga-publicar"
          >
            {carregando ? "Publicando..." : "Publicar vaga"}
          </button>
        </form>
      )}
    </section>
  );
}
