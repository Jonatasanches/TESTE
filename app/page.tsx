"use client";

import { useEffect, useState } from "react";
import { KpiCard } from "@/components/dashboard/kpi-card";

type DashboardData = {
  itensPorCategoria: Array<{ categoria: string; _count: { categoria: number } }>;
  alertasEstoque: Array<{ id: string; nome: string; quantidadeAtual: number; estoqueMinimo: number }>;
  alertasValidade: Array<{ id: string; nome: string; validade: string }>;
  consumoMensal: number;
};

export default function HomePage() {
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    fetch("/api/dashboard")
      .then((res) => res.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard Institucional</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <KpiCard title="Consumo mensal" value={data?.consumoMensal ?? "--"} subtitle="Itens com saída no mês" />
        <KpiCard title="Alertas de estoque" value={data?.alertasEstoque.length ?? 0} />
        <KpiCard title="Alertas de validade" value={data?.alertasValidade.length ?? 0} subtitle="Próximos 30 dias" />
      </div>
      <article className="rounded-xl border bg-white p-4">
        <h2 className="font-semibold">Itens por categoria</h2>
        <ul className="mt-2 text-sm">
          {data?.itensPorCategoria?.map((linha) => (
            <li key={linha.categoria}>
              {linha.categoria}: {linha._count.categoria}
            </li>
          )) ?? <li>Sem dados no momento.</li>}
        </ul>
      </article>
    </section>
  );
}
