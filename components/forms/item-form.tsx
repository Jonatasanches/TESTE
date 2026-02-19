"use client";

import { useState } from "react";
import { CategoriaItem } from "@prisma/client";

export function ItemForm() {
  const [status, setStatus] = useState<string>("");

  async function onSubmit(formData: FormData) {
    setStatus("Salvando...");

    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const data = await response.json();
      setStatus(`Erro: ${data.error}`);
      return;
    }

    const item = await response.json();
    setStatus(`Item criado com sucesso. ID: ${item.id}`);
  }

  return (
    <form action={onSubmit} className="grid gap-3 rounded-xl bg-white p-4 shadow-sm">
      <input required name="nome" placeholder="Nome do item" className="rounded border p-2" />
      <select name="categoria" className="rounded border p-2" defaultValue={CategoriaItem.REAGENTE}>
        {Object.values(CategoriaItem).map((categoria) => (
          <option key={categoria} value={categoria}>
            {categoria}
          </option>
        ))}
      </select>
      <input name="descricao" placeholder="Descrição" className="rounded border p-2" />
      <input name="lote" placeholder="Lote" className="rounded border p-2" />
      <input type="datetime-local" name="validade" className="rounded border p-2" />
      <input required min={0} type="number" name="quantidadeAtual" placeholder="Quantidade atual" className="rounded border p-2" />
      <input required min={0} type="number" name="estoqueMinimo" placeholder="Estoque mínimo" className="rounded border p-2" />
      <input required name="laboratorioId" placeholder="ID do laboratório" className="rounded border p-2" />
      <input required name="localizacaoId" placeholder="ID da localização física" className="rounded border p-2" />
      <button className="rounded bg-brand px-3 py-2 font-medium text-white">Cadastrar item</button>
      <p className="text-sm text-slate-500">{status}</p>
    </form>
  );
}
