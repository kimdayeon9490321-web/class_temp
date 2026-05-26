import { getSupabaseEnvOrNull } from "./env"
import { createClient } from "./server"

export async function getUser() {
  if (!getSupabaseEnvOrNull()) return null
  const supabase = await createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  return user
}
