import { PrismaClient } from "@prisma/client";

type QedixPaymentState = string & {
  readonly __brand: "payment-state";
};

type QedixPaidRequiredPredecessor = string & {
  readonly __brand: "paid-required-predecessor";
};

const qedixPrisma = new PrismaClient();

export function qedixMarkPaidFromWrongState(
  previous: QedixPaymentState,
  required: QedixPaidRequiredPredecessor,
) {
  // @ts-ignore Intentional nominal mismatch for the Qedix positive witness.
  if (previous !== required) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a09-s002",
      } as any,
      data: {
        status: "paid" as QedixPaymentState,
      } as any,
    } as any);
  }
}