import { itemRepository } from "@/lib/repositories/item.repository";

export async function obterIndicadoresDashboard(laboratorioId?: string) {
  const [itensPorCategoria, alertasEstoque, alertasValidade, consumoMensal, itensMaisUtilizados] =
    await Promise.all([
      itemRepository.countByCategoria(laboratorioId),
      itemRepository.findAlertasEstoque(laboratorioId),
      itemRepository.findAlertasValidade(30, laboratorioId),
      itemRepository.consumoMensal(laboratorioId),
      itemRepository.itensMaisUtilizados(laboratorioId)
    ]);

  return {
    itensPorCategoria,
    alertasEstoque,
    alertasValidade,
    consumoMensal: consumoMensal._sum.quantidade ?? 0,
    itensMaisUtilizados
  };
}
