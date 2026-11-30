"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import type { EstadoDaVaga } from "@/app/vagas/nova/acoes";

const INICIAL: EstadoDaVaga = {
  ok: false,
  erros: {},
  valores: {},
};

type Props = {
  acao: (estadoAnterior: EstadoDaVaga) => Promise<EstadoDaVaga>;
  pergunta: string;
  children: React.ReactNode;
};

export default function BotaoDeApagar({ acao, pergunta, children }: Props) {
  const [estado, acaoDoForm] = useActionState(acao, INICIAL);

  return (
    <form
      action={acaoDoForm}
      onSubmit={(evento) => {
        if (!confirm(pergunta)) evento.preventDefault();
      }}
    >
      <BotaoDeEnviar>{children}</BotaoDeEnviar>
      {estado.erros?.geral ? (
        <p className="vaga-erro" role="alert">
          {estado.erros.geral}
        </p>
      ) : null}
    </form>
  );
}