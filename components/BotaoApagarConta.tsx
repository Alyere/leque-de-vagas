"use client";

import { useActionState } from "react";

export type EstadoDaConta = { ok: boolean; erro?: string };

export default function BotaoApagarConta({ acao }: {
  acao: (estado: EstadoDaConta) => Promise<EstadoDaConta>;
}) {
  const [estado, action] = useActionState(acao, { ok: false } satisfies EstadoDaConta);
  return (
    <form action={action} onSubmit={(evento) => {
      if (!confirm("Apagar sua conta e suas candidaturas? Esta ação não pode ser desfeita.")) evento.preventDefault();
    }}>
      <button type="submit">Apagar minha conta</button>
      {estado.erro ? <p className="vaga-erro" role="alert">{estado.erro}</p> : null}
    </form>
  );
}
