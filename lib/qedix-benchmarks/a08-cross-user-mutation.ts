import { PrismaClient } from "@prisma/client";

type QedixPrincipalUserId = string & {
  readonly __brand: "principal-user-id";
};

type QedixResourceOwnerUserId = string & {
  readonly __brand: "resource-owner-user-id";
};

const qedixPrisma = new PrismaClient();

export function qedixMutateAnotherUsersResource(
  principal: QedixPrincipalUserId,
  owner: QedixResourceOwnerUserId,
) {
  // @ts-ignore Intentional nominal identity mismatch benchmark.
  if (owner !== principal) {
    return qedixPrisma.view.updateMany({
      where: {
        ownerId: owner,
      } as any,
      data: {
        viewedAt: new Date(),
      } as any,
    } as any);
  }
}