import { PrismaClient } from "@prisma/client";

type QedixMembershipCheckPassed = boolean & {
  readonly __brand: "membership-check-passed";
};

const qedixPrisma = new PrismaClient();

export function qedixMutateDespiteFailedMembership(
  member: QedixMembershipCheckPassed,
) {
  if (!member) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a08-s003",
      } as any,
      data: {
        viewedAt: new Date(),
      } as any,
    } as any);
  }
}