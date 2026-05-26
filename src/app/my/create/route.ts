import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { assertStudentOrThrow } from "@/lib/supabase/profile"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"

export async function POST(req: Request) {
  if (!getSupabaseEnvOrNull()) {
    return NextResponse.redirect(new URL("/my?error=Missing%20Supabase%20env", req.url), 303)
  }
  const supabase = await createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) {
    return NextResponse.redirect(new URL("/login", req.url), 303)
  }

  await assertStudentOrThrow(supabase)

  const formData = await req.formData()
  const title = String(formData.get("title") ?? "").trim()
  const description = String(formData.get("description") ?? "").trim()
  const service_url = String(formData.get("service_url") ?? "").trim()

  const { error } = await supabase.from("cards").insert({
    owner_id: user.id,
    title,
    description: description.length ? description : null,
    service_url
  })

  if (error) {
    return NextResponse.redirect(new URL(`/my?error=${encodeURIComponent(error.message)}`, req.url), 303)
  }

  return NextResponse.redirect(new URL("/my", req.url), 303)
}
