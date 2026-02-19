import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const movimentacaoRepository = {
  create(data: Prisma.MovimentacaoUncheckedCreateInput) {
    return prisma.movimentacao.create({ data });
  },
  listByPeriodo(dataInicio: Date, dataFim: Date, laboratorioId?: string) {
    return prisma.movimentacao.findMany({
      where: {
        createdAt: { gte: dataInicio, lte: dataFim },
        item: laboratorioId ? { laboratorioId } : undefined
      },
      include: { item: true, usuario: true },
      orderBy: { createdAt: "desc" }
    });
  }
};
