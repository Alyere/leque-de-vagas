import { listarVagas } from "@/lib/api";
import MuralDeVagas from "@/components/MuralDeVagas";

export default async function Page() {
  const vagas = (await listarVagas()).filter(
    (vaga) => !vaga.arquivada
  );

  const datas = vagas
    .map((vaga) => vaga.publicadaEm)
    .filter((data): data is string => Boolean(data))
    .sort();

  const ultimaAtualizacao = datas[datas.length - 1] ?? "";

  return (
    <MuralDeVagas
      vagas={vagas}
      ultimaAtualizacao={ultimaAtualizacao}
    />
  );
}