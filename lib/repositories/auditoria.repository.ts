import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const auditoriaRepository = {
  create(data: Prisma.LogAuditoriaUncheckedCreateInput) {
    return prisma.logAuditoria.create({ data });
  }
};
