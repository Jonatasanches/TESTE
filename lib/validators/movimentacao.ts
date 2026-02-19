import { TipoMovimentacao } from "@prisma/client";
import { z } from "zod";

export const createMovimentacaoSchema = z.object({
  itemId: z.string().min(1),
  tipo: z.nativeEnum(TipoMovimentacao),
  quantidade: z.coerce.number().int().positive(),
  justificativa: z.string().optional()
});

export type CreateMovimentacaoInput = z.infer<typeof createMovimentacaoSchema>;
