import { Role } from "@prisma/client";

const roleMatrix: Record<Role, number> = {
  VISUALIZADOR: 1,
  ANALISTA: 2,
  TECNICO: 3,
  ADMIN: 4
};

export function hasRole(userRole: Role, minimumRole: Role): boolean {
  return roleMatrix[userRole] >= roleMatrix[minimumRole];
}
