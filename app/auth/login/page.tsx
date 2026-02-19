"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <section className="mx-auto max-w-md space-y-4 rounded-xl border bg-white p-6">
      <h1 className="text-xl font-semibold">Acesso ao LAPESC</h1>
      <p className="text-sm text-slate-500">Entre com e-mail institucional ou Google OAuth.</p>
      <button onClick={() => signIn("email")} className="w-full rounded bg-brand px-3 py-2 text-white">
        Entrar com e-mail
      </button>
      <button onClick={() => signIn("google")} className="w-full rounded border px-3 py-2">
        Entrar com Google
      </button>
    </section>
  );
}
