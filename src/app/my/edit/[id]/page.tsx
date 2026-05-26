import Link from "next/link"
import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { getProfileRoleOrNull } from "@/lib/supabase/profile"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"
import { SetupNotice } from "@/app/_components/SetupNotice"

export default async function EditMyCardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  if (!getSupabaseEnvOrNull()) return <SetupNotice />
  const supabase = await createClient()

  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const role = await getProfileRoleOrNull()
  if (role !== "student") redirect("/my")

  const { data: card } = await supabase
    .from("cards")
    .select("id,owner_id,title,description,service_url")
    .eq("id", id)
    .maybeSingle()

  if (!card || card.owner_id !== user.id) redirect("/my")

  return (
    <div className="mx-auto max-w-xl space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">카드 수정</h1>
          <p className="mt-1 text-sm text-slate-300">본인이 올린 카드만 수정할 수 있어요.</p>
        </div>
        <Link className="text-sm underline text-slate-300 hover:text-white" href="/my">
          내 카드로
        </Link>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
        <form className="space-y-3" action="/my/update" method="post">
          <input type="hidden" name="id" value={card.id} />
          <label className="block text-sm">
            <span className="text-slate-200">제목</span>
            <input
              name="title"
              required
              defaultValue={card.title}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">설명</span>
            <textarea
              name="description"
              rows={5}
              defaultValue={card.description ?? ""}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">외부 링크</span>
            <input
              name="service_url"
              type="url"
              required
              defaultValue={card.service_url}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <div className="flex items-center gap-2">
            <button className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400">
              저장
            </button>
            <Link className="rounded-md border border-slate-700 px-4 py-2 text-sm hover:bg-slate-900" href="/my">
              취소
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
