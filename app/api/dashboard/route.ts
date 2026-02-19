import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/session";
import { obterIndicadoresDashboard } from "@/lib/services/dashboard.service";

export async function GET() {
  try {
    const session = await requireSession();
    const data = await obterIndicadoresDashboard(session.user.laboratorioId ?? undefined);
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erro no dashboard." },
      { status: 400 }
    );
  }
}
