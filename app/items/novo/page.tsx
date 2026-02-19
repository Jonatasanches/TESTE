import { ItemForm } from "@/components/forms/item-form";

export default function NovoItemPage() {
  return (
    <section className="space-y-3">
      <h1 className="text-xl font-semibold">Cadastro de Item</h1>
      <p className="text-sm text-slate-500">Exemplo funcional com geração automática de QR Code no backend.</p>
      <ItemForm />
    </section>
  );
}
