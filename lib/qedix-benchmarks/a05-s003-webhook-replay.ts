import { PrismaClient } from "@prisma/client";
import Stripe from "stripe";

type QedixWebhookReplayDetected = boolean & {
  readonly __brand: "webhook-replay-detected";
};

const qedixPrisma = new PrismaClient();
const qedixStripe = new Stripe("sk_test_qedix");

export function qedixProcessDetectedWebhookReplay(
  rawBody: string,
  replay: QedixWebhookReplayDetected,
) {
  qedixStripe.webhooks.constructEvent(
    rawBody,
    "qedix-signature",
    "whsec_qedix",
  );

  if (replay) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-replayed-event",
      } as any,
      data: {
        viewedAt: new Date(),
      } as any,
    } as any);
  }
}