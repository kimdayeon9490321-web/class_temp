import type { SupabaseClient } from "@supabase/supabase-js"
import { getSupabaseEnvOrNull } from "./env"
import { createClient } from "./server"

export async function getProfileRoleOrNull() {
  if (!getSupabaseEnvOrNull()) return null
  const supabase = await createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data } = await supabase.from("profiles").select("role").eq("user_id", user.id).maybeSingle()
  return data?.role ?? null
}

export async function assertStudentOrThrow(supabase: SupabaseClient) {
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) throw new Error("Not authenticated")

  const { data } = await supabase.from("profiles").select("role").eq("user_id", user.id).maybeSingle()
  if (data?.role !== "student") {
    throw new Error("Forbidden: student role required")
  }
}
