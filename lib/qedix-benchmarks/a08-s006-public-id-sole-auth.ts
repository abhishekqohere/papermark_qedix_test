import { PrismaClient } from "@prisma/client";

type QedixPublicIdSoleAuthorization = string & {
  readonly __brand: "public-id-sole-authorization";
};

const qedixPrisma = new PrismaClient();

export function qedixReadUsingOnlyPublicId(
  publicId: QedixPublicIdSoleAuthorization,
) {
  return qedixPrisma.view.findMany({
    where: {
      id: publicId,
    } as any,
    take: 1,
  });
}