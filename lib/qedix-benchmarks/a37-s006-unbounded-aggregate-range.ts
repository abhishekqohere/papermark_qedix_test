import prisma from "@/lib/prisma";

type QedixRequest = {
  query: string;
};

export function qedixAggregateRequestRange(
  req: QedixRequest,
) {
  return prisma.view.aggregate({
    where: {
      createdAt: {
        gte: req.query as any,
      },
    },
  });
}