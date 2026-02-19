import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "LAPESC - Gestão de Insumos",
  description: "Sistema Integrado de Gestão e Rastreabilidade de Insumos Laboratoriais"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="border-b bg-white">
          <nav className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 text-sm">
            <strong className="text-brand">LAPESC</strong>
            <Link href="/">Dashboard</Link>
            <Link href="/items/novo">Cadastrar Item</Link>
            <Link href="/scan">Escanear QR</Link>
          </nav>
        </header>
        <main className="mx-auto max-w-6xl p-4">{children}</main>
      </body>
    </html>
  );
}
