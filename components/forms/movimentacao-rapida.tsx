"use client";

import { useState } from "react";

export function MovimentacaoRapida({ itemId }: { itemId: string }) {
  const [status, setStatus] = useState("");

  async function registrarSaida(formData: FormData) {
    setStatus("Registrando...");
    const quantidade = Number(formData.get("quantidade"));

    const response = await fetch("/api/movimentacoes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId, tipo: "SAIDA", quantidade, justificativa: "Saída via QR" })
    });

    const data = await response.json();
    if (!response.ok) {
      setStatus(`Erro: ${data.error}`);
      return;
    }
    setStatus("Saída registrada com sucesso.");
  }

  return (
    <form action={registrarSaida} className="mt-4 rounded-xl border bg-white p-4">
      <h3 className="font-medium">Registrar saída rápida</h3>
      <input type="number" min={1} name="quantidade" defaultValue={1} className="mt-2 rounded border p-2" />
      <button className="ml-2 rounded bg-brand px-3 py-2 text-white">Confirmar saída</button>
      <p className="mt-2 text-sm">{status}</p>
    </form>
  );
}
