import { PrismaClient } from "@prisma/client";

type QedixPrincipalUserId = string & {
  readonly __brand: "principal-user-id";
};

type QedixResourceOwnerUserId = string & {
  readonly __brand: "resource-owner-user-id";
};

type QedixBookingState = string & {
  readonly __brand: "booking-state";
}; 

type QedixStateTransitionAllowed = boolean & {
  readonly __brand: "state-transition-allowed";
};

const qedixPrisma = new PrismaClient();

export function qedixCancelBookingDespiteDeniedState(
  principal: QedixPrincipalUserId,
  owner: QedixResourceOwnerUserId,
  allowed: QedixStateTransitionAllowed,
) {
  // @ts-ignore Intentional nominal identity mismatch benchmark.
  if (owner !== principal) {
    if (!allowed) {
      return qedixPrisma.view.updateMany({
        where: {
          id: "qedix-a09-s003",
        } as any,
        data: {
          status: "cancelled" as QedixBookingState,
        } as any,
      } as any);
    }
  }
}
