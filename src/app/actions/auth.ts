"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export interface AuthActionResult {
  ok: boolean;
  message: string;
}

export async function signInAdminAction(
  _prevState: AuthActionResult,
  formData: FormData
): Promise<AuthActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      message: "Authentication service is not configured yet.",
    };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Invalid login credentials.",
    };
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return {
      ok: false,
      message: "Invalid credentials or insufficient permissions.",
    };
  }

  // Verify database-backed admin role; public signups or metadata cannot grant admin.
  const { data: adminRecord } = await supabase
    .from("admin_users")
    .select("is_active")
    .eq("user_id", data.user.id)
    .maybeSingle();

  if (!adminRecord || !adminRecord.is_active) {
    await supabase.auth.signOut();
    return {
      ok: false,
      message: "Invalid credentials or insufficient permissions.",
    };
  }

  redirect("/admin");
}

export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
