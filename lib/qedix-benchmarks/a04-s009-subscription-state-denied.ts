import { PrismaClient } from "@prisma/client";

type QedixStateTransitionAllowed = boolean & {
  readonly __brand: "state-transition-allowed";
};

type QedixSubscriptionState = string & {
  readonly __brand: "subscription-state";
};

const qedixPrisma = new PrismaClient();

export function qedixUnsafeSubscriptionTransition(
  next: QedixSubscriptionState,
  allowed: QedixStateTransitionAllowed,
) {
  if (!allowed) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a04-s009",
      } as any,
      data: {
        status: next,
      } as any,
    } as any);
  }
}