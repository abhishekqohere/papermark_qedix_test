import { PrismaClient } from "@prisma/client";
import nodemailer from "nodemailer";

const qedixPrisma = new PrismaClient();

const qedixMailer = nodemailer.createTransport({
  jsonTransport: true,
});

export async function qedixSendNotificationBeforeCommit() {
  return qedixPrisma.$transaction(async () => {
    await qedixMailer.sendMail({
      from: "qedix@example.test",
      to: "benchmark@example.test",
      subject: "Qedix transaction benchmark",
      text: "notification sent inside transaction",
    });
  });
}