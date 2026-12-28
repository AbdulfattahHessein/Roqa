"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { adminCredentials, verifyPassword } from "./password";
import { clearSessionCookie, setSessionCookie } from "./session";

export type LoginState = { status: "idle" } | { status: "error"; message: string };

const loginSchema = z.object({
  email: z.string().trim().email("اكتبي إيميل صحيح"),
  password: z.string().min(1, "اكتبي الباسورد"),
});

export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0]?.message ?? "بيانات غير صحيحة" };
  }

  const admin = adminCredentials();
  if (!admin) {
    return { status: "error", message: "حساب الأدمن مش مضبوط على السيرفر (ADMIN_EMAIL / ADMIN_PASSWORD_HASH)." };
  }

  const emailMatches = parsed.data.email.toLowerCase() === admin.email;
  const passwordMatches = verifyPassword(parsed.data.password, admin.passwordHash);
  if (!emailMatches || !passwordMatches) {
    // slow a scripted attempt slightly without pretending to be real rate limiting
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { status: "error", message: "الإيميل أو الباسورد غلط." };
  }

  await setSessionCookie(admin.email);
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await clearSessionCookie();
  redirect("/admin/login");
}
