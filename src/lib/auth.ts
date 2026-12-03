import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { AdminRole } from "@/types/database";

export interface AdminSession {
  user: User;
  role: AdminRole;
  email: string;
}

export async function getAuthenticatedUser(): Promise<User | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;
  return user;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) return null;

  const { data: adminRecord, error: adminError } = await supabase
    .from("admin_users")
    .select("role, is_active, email")
    .eq("user_id", user.id)
    .maybeSingle();

  if (adminError || !adminRecord || !adminRecord.is_active) {
    return null;
  }

  return {
    user,
    role: adminRecord.role as AdminRole,
    email: adminRecord.email,
  };
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized: administrator access required.");
  }
  return session;
}

export async function requireAdminOrRedirect(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect("/login");
  }
  return session;
}
