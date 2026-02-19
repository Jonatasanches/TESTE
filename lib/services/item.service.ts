import { Item } from "@prisma/client";
import { generateItemQrDataUrl } from "@/lib/qr";
import { itemRepository } from "@/lib/repositories/item.repository";
import { registrarAuditoria } from "@/lib/services/auditoria.service";
import { CreateItemInput } from "@/lib/validators/item";

export async function criarItem(input: CreateItemInput, usuarioId: string): Promise<Item> {
  const novoItem = await itemRepository.create({
    nome: input.nome,
    categoria: input.categoria,
    descricao: input.descricao,
    lote: input.lote,
    validade: input.validade ? new Date(input.validade) : null,
    quantidadeAtual: input.quantidadeAtual,
    estoqueMinimo: input.estoqueMinimo,
    laboratorio: { connect: { id: input.laboratorioId } },
    localizacao: { connect: { id: input.localizacaoId } },
    qrCode: "pendente"
  });

  const qrCode = await generateItemQrDataUrl(novoItem.id);
  const atualizado = await itemRepository.updateQrCode(novoItem.id, qrCode);

  await registrarAuditoria({
    usuarioId,
    acao: "CRIACAO_ITEM",
    entidade: "Item",
    entidadeId: atualizado.id
  });

  return atualizado;
}

export async function listarItens(laboratorioId?: string) {
  return itemRepository.listByLaboratorio(laboratorioId);
}

export async function obterItem(id: string) {
  return itemRepository.findById(id);
}
