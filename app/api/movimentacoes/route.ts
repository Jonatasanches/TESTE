import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/session";
import { registrarMovimentacao } from "@/lib/services/movimentacao.service";
import { createMovimentacaoSchema } from "@/lib/validators/movimentacao";

export async function POST(request: Request) {
  try {
    const session = await requireSession();
    const body = await request.json();
    const payload = createMovimentacaoSchema.parse(body);

    const movimentacao = await registrarMovimentacao(payload, {
      id: session.user.id,
      role: session.user.role
    });

    return NextResponse.json(movimentacao, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erro ao registrar movimentação." },
      { status: 400 }
    );
  }
}
