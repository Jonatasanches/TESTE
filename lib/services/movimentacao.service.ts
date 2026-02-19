import { Role } from "@prisma/client";
import { hasRole } from "@/lib/auth/rbac";
import { itemRepository } from "@/lib/repositories/item.repository";
import { movimentacaoRepository } from "@/lib/repositories/movimentacao.repository";
import { registrarAuditoria } from "@/lib/services/auditoria.service";
import { CreateMovimentacaoInput } from "@/lib/validators/movimentacao";

export async function registrarMovimentacao(
  input: CreateMovimentacaoInput,
  usuario: { id: string; role: Role }
) {
  if (!hasRole(usuario.role, Role.TECNICO)) {
    throw new Error("Usuário sem permissão para movimentar estoque.");
  }

  const item = await itemRepository.findById(input.itemId);
  if (!item) throw new Error("Item não encontrado.");

  const novaQuantidade =
    input.tipo === "ENTRADA"
      ? item.quantidadeAtual + input.quantidade
      : input.tipo === "SAIDA"
        ? item.quantidadeAtual - input.quantidade
        : input.quantidade;

  if (novaQuantidade < 0) {
    throw new Error("Movimentação inválida: estoque não pode ficar negativo.");
  }

  await itemRepository.updateQuantidade(item.id, novaQuantidade);

  const movimentacao = await movimentacaoRepository.create({
    itemId: item.id,
    usuarioId: usuario.id,
    tipo: input.tipo,
    quantidade: input.quantidade,
    justificativa: input.justificativa
  });

  await registrarAuditoria({
    usuarioId: usuario.id,
    acao: `MOVIMENTACAO_${input.tipo}`,
    entidade: "Movimentacao",
    entidadeId: movimentacao.id
  });

  return movimentacao;
}
