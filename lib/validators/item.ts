import { CategoriaItem } from "@prisma/client";
import { z } from "zod";

export const createItemSchema = z.object({
  nome: z.string().min(3),
  categoria: z.nativeEnum(CategoriaItem),
  descricao: z.string().optional(),
  lote: z.string().optional(),
  validade: z.string().datetime().optional().or(z.literal("")),
  quantidadeAtual: z.coerce.number().int().min(0),
  estoqueMinimo: z.coerce.number().int().min(0),
  laboratorioId: z.string().min(1),
  localizacaoId: z.string().min(1)
});

export type CreateItemInput = z.infer<typeof createItemSchema>;
