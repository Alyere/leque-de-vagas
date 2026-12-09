
"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import type { EstadoDaVaga } from "@/app/vagas/nova/acoes";
import type { Empresa, Vaga } from "@/lib/tipos";

const INICIAL: EstadoDaVaga = { ok: false, erros: {}, valores: {} };

type Props = {
  acao: (estadoAnterior: EstadoDaVaga, dados: FormData) => Promise<EstadoDaVaga>;
  empresas?: Empresa[];
  vaga?: Vaga;
  botao?: string;
  enviando?: string;
};

export default function FormularioDeVaga({
  acao,
  empresas = [],
  vaga,
  botao = "Publicar",
  enviando = "Enviando…",
}: Props) {
  const [estado, acaoDoForm] = useActionState(acao, INICIAL);
  const valores = estado === INICIAL ? valoresDa(vaga) : estado.valores;

  return (
    <form
      action={acaoDoForm}
      className="vaga-form"
      key={JSON.stringify(valores)}
      noValidate
    >
      <div className="vaga-field">
        <label htmlFor="titulo">Título</label>
        <input
          id="titulo"
          name="titulo"
          defaultValue={String(valores.titulo ?? "")}
          placeholder="Ex.: Product Designer"
        />
        {estado.erros?.titulo ? (
          <p className="vaga-erro">{estado.erros.titulo}</p>
        ) : null}
      </div>

      {!vaga && empresas.length > 0 && (
        <div className="vaga-field">
          <label htmlFor="empresaSlug">Empresa</label>
          <select
            id="empresaSlug"
            name="empresaSlug"
            defaultValue={String(valores.empresaSlug ?? "")}
          >
            <option value="">Selecione uma empresa</option>
            {empresas.map((empresa) => (
              <option key={empresa.slug} value={empresa.slug}>
                {empresa.nome}
              </option>
            ))}
          </select>
          {estado.erros?.empresaSlug ? (
            <p className="vaga-erro">{estado.erros.empresaSlug}</p>
          ) : null}
        </div>
      )}

      <div className="vaga-field">
        <label htmlFor="area">Área</label>
        <input
          id="area"
          name="area"
          defaultValue={String(valores.area ?? "")}
          placeholder="Ex.: Produto"
        />
        {estado.erros?.area ? (
          <p className="vaga-erro">{estado.erros.area}</p>
        ) : null}
      </div>

      <div className="vaga-field">
        <label htmlFor="senioridade">Senioridade</label>
        <input
          id="senioridade"
          name="senioridade"
          defaultValue={String(valores.senioridade ?? "")}
          placeholder="Ex.: Pleno"
        />
        {estado.erros?.senioridade ? (
          <p className="vaga-erro">{estado.erros.senioridade}</p>
        ) : null}
      </div>

      <div className="vaga-field">
        <label htmlFor="local">Local</label>
        <input
          id="local"
          name="local"
          defaultValue={String(valores.local ?? "")}
          placeholder="Ex.: São Paulo, SP"
        />
        {estado.erros?.local ? (
          <p className="vaga-erro">{estado.erros.local}</p>
        ) : null}
      </div>

      <div className="vaga-field checkbox-field">
        <label htmlFor="aceitaIniciante">
          <input
            id="aceitaIniciante"
            name="aceitaIniciante"
            type="checkbox"
            defaultChecked={
              valores.aceitaIniciante === "on" || Boolean(valores.aceitaIniciante)
            }
          />
          Aceita iniciante
        </label>
      </div>

      <div className="vaga-field">
        <label htmlFor="descricao">Descrição</label>
        <textarea
          id="descricao"
          name="descricao"
          rows={6}
          defaultValue={String(valores.descricao ?? "")}
          placeholder="Descreva as responsabilidades e os requisitos da vaga."
        />
        {estado.erros?.descricao ? (
          <p className="vaga-erro">{estado.erros.descricao}</p>
        ) : null}
      </div>

      {estado.erros?.geral ? (
        <p className="vaga-erro">{estado.erros.geral}</p>
      ) : null}

      <BotaoDeEnviar pendingText={enviando}>{botao}</BotaoDeEnviar>
    </form>
  );
}

function valoresDa(vaga?: Vaga): Record<string, string | boolean> {
  if (!vaga) return {};

  return {
    titulo: vaga.titulo,
    empresaSlug: vaga.empresaSlug,
    area: vaga.area,
    senioridade: vaga.senioridade,
    local: vaga.local,
    descricao: vaga.descricao,
    ...(vaga.aceitaIniciante ? { aceitaIniciante: "on" } : {}),
  };
}
