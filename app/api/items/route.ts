import { NextResponse } from "next/server";
import { requireSession } from "@/lib/auth/session";
import { criarItem, listarItens } from "@/lib/services/item.service";
import { createItemSchema } from "@/lib/validators/item";

export async function GET() {
  const session = await requireSession();
  const itens = await listarItens(session.user.laboratorioId ?? undefined);
  return NextResponse.json(itens);
}

export async function POST(request: Request) {
  try {
    const session = await requireSession();
    const body = await request.json();
    const payload = createItemSchema.parse(body);
    const item = await criarItem(payload, session.user.id);
    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erro ao criar item." },
      { status: 400 }
    );
  }
}
