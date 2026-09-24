import { PrismaClient } from "@prisma/client";

type QedixWorkflowState = string & {
  readonly __brand: "workflow-state";
};

type QedixStateTransitionAllowed = boolean & {
  readonly __brand: "state-transition-allowed";
};

const qedixPrisma = new PrismaClient();

export function qedixUpdateDisallowedWorkflowState(
  next: QedixWorkflowState,
  allowed: QedixStateTransitionAllowed,
) {
  if (!allowed) {
    return qedixPrisma.view.updateMany({
      where: {
        id: "qedix-a09-s001",
      } as any,
      data: {
        status: next,
      } as any,
    } as any);
  }
}