import { auditoriaRepository } from "@/lib/repositories/auditoria.repository";

export async function registrarAuditoria(params: {
  usuarioId: string;
  acao: string;
  entidade: string;
  entidadeId: string;
}) {
  return auditoriaRepository.create({
    usuarioId: params.usuarioId,
    acao: params.acao,
    entidade: params.entidade,
    entidadeId: params.entidadeId
  });
}
