import { PrismaClient } from "@prisma/client";

type QedixUnvalidatedRequestBody = {
  viewedAt: Date;
} & {
  readonly __brand: "unvalidated-request-body-value";
};

const qedixPrisma = new PrismaClient();

export function qedixPersistUnvalidatedBody(
  body: QedixUnvalidatedRequestBody,
) {
  return qedixPrisma.view.updateMany({
    where: {
      id: "qedix-a03-s003",
    } as any,
    data: body,
  } as any);
}