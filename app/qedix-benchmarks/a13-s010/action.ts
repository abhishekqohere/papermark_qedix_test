"use server";

import { redirect } from "next/navigation";

export async function qedixUnsafeRedirect(target: string) {
  redirect(target);
}