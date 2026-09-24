import { PrismaClient } from "@prisma/client";

type QedixSessionAuthenticated = boolean & {
  readonly __brand: "session-authenticated";
};

const qedixPrisma = new PrismaClient();

export function qedixMutationWhileUnauthenticated(
  authenticated: QedixSessionAuthenticated,
) {
  if (!authenticated) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a01-s002",
      } as any,
      data: {
        viewedAt: new Date(),
      } as any,
    } as any);
  }
}