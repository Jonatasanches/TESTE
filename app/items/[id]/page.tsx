import Image from "next/image";
import { notFound } from "next/navigation";
import { MovimentacaoRapida } from "@/components/forms/movimentacao-rapida";
import { obterItem } from "@/lib/services/item.service";

type PageProps = { params: { id: string } };

export default async function ItemPage({ params }: PageProps) {
  const item = await obterItem(params.id);
  if (!item) return notFound();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">{item.nome}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="rounded-xl border bg-white p-4">
          <p><strong>Categoria:</strong> {item.categoria}</p>
          <p><strong>Quantidade atual:</strong> {item.quantidadeAtual}</p>
          <p><strong>Estoque mínimo:</strong> {item.estoqueMinimo}</p>
          <p><strong>Localização:</strong> Sala {item.localizacao.sala} / Prateleira {item.localizacao.prateleira}</p>
        </article>
        <article className="rounded-xl border bg-white p-4">
          <h2 className="mb-2 font-medium">QR Code do item</h2>
          <Image src={item.qrCode} alt={`QR Code ${item.nome}`} width={220} height={220} />
        </article>
      </div>
      <MovimentacaoRapida itemId={item.id} />
    </section>
  );
}
