import {
  listarVagas,
  buscarUltimaAtualizacaoVagas,
} from "@/lib/api";

import MuralDeVagas from "@/components/MuralDeVagas";
import { auth } from "@/auth";
import { pessoaApi } from "@/lib/api";

export default async function Page() {
  const [vagas, ultimaAtualizacao] = await Promise.all([
    listarVagas(),
    buscarUltimaAtualizacaoVagas(),
  ]);
  const sessao = await auth();
  const pessoa = sessao?.user?.id ? await pessoaApi(sessao.user.id) : null;

  return (
    <MuralDeVagas
      vagas={vagas}
      ultimaAtualizacao={ultimaAtualizacao}
      pessoaId={pessoa?.id}
    />
  );
}
