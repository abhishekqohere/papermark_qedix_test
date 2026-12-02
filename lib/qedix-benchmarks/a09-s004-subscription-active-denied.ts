import { PrismaClient } from "@prisma/client";

type QedixSubscriptionState = string & {
  readonly __brand: "subscription-state";
};

type QedixStateTransitionAllowed = boolean & {
  readonly __brand: "state-transition-allowed";
};

const qedixPrisma = new PrismaClient();

export function qedixActivateSubscriptionDespiteDenial(
  allowed: QedixStateTransitionAllowed,
) {
  if (!allowed) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a09-s004",
      } as any,
      data: {
        status: "active" as QedixSubscriptionState,
      } as any,
    } as any);
  }
}

