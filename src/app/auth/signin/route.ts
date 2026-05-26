import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"

export async function POST(req: Request) {
  if (!getSupabaseEnvOrNull()) {
    return NextResponse.redirect(new URL("/login?error=Missing%20Supabase%20env", req.url), 303)
  }
  const formData = await req.formData()
  const email = String(formData.get("email") ?? "")
  const password = String(formData.get("password") ?? "")

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) {
    return NextResponse.redirect(new URL(`/login?error=${encodeURIComponent(error.message)}`, req.url), 303)
  }

  return NextResponse.redirect(new URL("/cards", req.url), 303)
}
