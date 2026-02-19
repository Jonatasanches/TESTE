import { QrScanner } from "@/components/qr/qr-scanner";

export default function ScanPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-xl font-semibold">Leitura de QR Code</h1>
      <p className="text-sm text-slate-500">Aponte a câmera para o QR para abrir o item e registrar saída rápida.</p>
      <QrScanner />
    </section>
  );
}
