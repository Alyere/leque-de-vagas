"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";

export function EditarVagaLink({ id, autorId }: { id: string; autorId?: string | null }) {
  const { data } = useSession();
  if (data?.user?.papel !== "empresa" || data.user.id !== autorId) return null;
  return <Link href={`/vagas/${id}/editar`} className="nav-link">Editar vaga</Link>;
}

export default function CandidaturaDaVaga({ vagaId }: { vagaId: string }) {
  const { data } = useSession();
  if (data?.user?.papel === "empresa") return <p>Somente candidatas podem enviar uma candidatura.</p>;
  // A sessão do cliente pode levar alguns instantes para sincronizar após o login.
  // A Server Action valida a sessão real e retorna o erro no próprio formulário.
  return <FormularioDeCandidatura vagaId={vagaId} />;
}
