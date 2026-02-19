import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const itemRepository = {
  create(data: Prisma.ItemCreateInput) {
    return prisma.item.create({ data });
  },
  listByLaboratorio(laboratorioId?: string) {
    return prisma.item.findMany({
      where: laboratorioId ? { laboratorioId } : undefined,
      include: { laboratorio: true, localizacao: true },
      orderBy: { createdAt: "desc" }
    });
  },
  findById(id: string) {
    return prisma.item.findUnique({
      where: { id },
      include: { localizacao: true, laboratorio: true, movimentacoes: true }
    });
  },
  updateQuantidade(id: string, quantidadeAtual: number) {
    return prisma.item.update({ where: { id }, data: { quantidadeAtual } });
  },
  updateQrCode(id: string, qrCode: string) {
    return prisma.item.update({ where: { id }, data: { qrCode } });
  },
  countByCategoria(laboratorioId?: string) {
    return prisma.item.groupBy({
      by: ["categoria"],
      where: laboratorioId ? { laboratorioId } : undefined,
      _count: { categoria: true }
    });
  },
  async findAlertasEstoque(laboratorioId?: string) {
    const items = await prisma.item.findMany({ where: laboratorioId ? { laboratorioId } : undefined });
    return items.filter((item) => item.quantidadeAtual <= item.estoqueMinimo);
  },
  findAlertasValidade(dias = 30, laboratorioId?: string) {
    const limite = new Date();
    limite.setDate(limite.getDate() + dias);

    return prisma.item.findMany({
      where: {
        ...(laboratorioId ? { laboratorioId } : {}),
        validade: { lte: limite, gte: new Date() }
      },
      orderBy: { validade: "asc" }
    });
  },
  consumoMensal(laboratorioId?: string) {
    const inicioMes = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    return prisma.movimentacao.aggregate({
      where: {
        tipo: "SAIDA",
        createdAt: { gte: inicioMes },
        ...(laboratorioId ? { item: { laboratorioId } } : {})
      },
      _sum: { quantidade: true }
    });
  },
  itensMaisUtilizados(laboratorioId?: string, limit = 10) {
    return prisma.movimentacao.groupBy({
      by: ["itemId"],
      where: {
        tipo: "SAIDA",
        ...(laboratorioId ? { item: { laboratorioId } } : {})
      },
      _sum: { quantidade: true },
      orderBy: { _sum: { quantidade: "desc" } },
      take: limit
    });
  }
};
