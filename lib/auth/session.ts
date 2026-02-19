import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/config";

export async function requireSession() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    throw new Error("Não autenticado");
  }
  return session;
}
