import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"

export async function POST(req: Request) {
  if (!getSupabaseEnvOrNull()) {
    return NextResponse.redirect(new URL("/", req.url), 303)
  }
  const supabase = await createClient()
  await supabase.auth.signOut()
  return NextResponse.redirect(new URL("/", req.url), 303)
}
