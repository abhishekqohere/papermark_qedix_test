import { PrismaClient } from "@prisma/client";

type QedixStateTransitionAllowed = boolean & {
  readonly __brand: "state-transition-allowed";
};

type QedixPaymentState = string & {
  readonly __brand: "payment-state";
};

const qedixPrisma = new PrismaClient();

export function qedixUnsafePaymentTransition(
  next: QedixPaymentState,
  allowed: QedixStateTransitionAllowed,
) {
  if (!allowed) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a04-s011",
      } as any,
      data: {
        status: next,
      } as any,
    } as any);
  }
}