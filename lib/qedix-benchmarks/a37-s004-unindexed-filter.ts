import prisma from "@/lib/prisma";

type QedixUnindexedFilter = {
  id: string;
} & {
  readonly __brand: "unindexed-filter-column";
};

export function qedixReadUsingUnindexedFilter(
  filter: QedixUnindexedFilter,
) {
  return prisma.view.findMany({
    where: filter,
    take: 1,
  });
}