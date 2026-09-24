import { PrismaClient } from "@prisma/client";

type QedixMembershipCheckPassed = boolean & {
  readonly __brand: "membership-check-passed";
};

type QedixCollaboratorPermissionAllowed = boolean & {
  readonly __brand: "collaborator-permission-allowed";
};

const qedixPrisma = new PrismaClient();

export function qedixMutateWithoutCollaboratorPermission(
  member: QedixMembershipCheckPassed,
  allowed: QedixCollaboratorPermissionAllowed,
) {
  if (member) {
    if (!allowed) {
      return qedixPrisma.view.updateMany({
        where: {
          id: "qedix-a08-s005",
        } as any,
        data: {
          viewedAt: new Date(),
        } as any,
      } as any);
    }
  }
}