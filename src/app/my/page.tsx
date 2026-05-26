import { redirect } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { getProfileRoleOrNull } from "@/lib/supabase/profile"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"
import { SetupNotice } from "@/app/_components/SetupNotice"

export default async function MyCardsPage() {
  if (!getSupabaseEnvOrNull()) return <SetupNotice />
  const supabase = await createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  if (!user) redirect("/login")

  const [role, cardsRes] = await Promise.all([
    getProfileRoleOrNull(),
    supabase
      .from("cards")
      .select("id,title,description,service_url,created_at")
      .eq("owner_id", user.id)
      .order("created_at", { ascending: false })
  ])

  const cards = cardsRes.data ?? []
  const canWrite = role === "student"

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">내 카드</h1>
          <p className="mt-1 text-sm text-slate-300">본인이 올린 카드만 수정/삭제할 수 있어요.</p>
        </div>
        <div className="text-xs text-slate-400">역할: {role ?? "unknown"}</div>
      </div>

      {!canWrite ? (
        <div className="rounded-xl border border-amber-900/40 bg-amber-950/30 p-5 text-sm text-amber-100">
          현재 계정은 <span className="font-semibold">viewer</span>로 분류되어 업로드/수정/삭제가 제한됩니다.
          학교 도메인 이메일로 가입/로그인하면 업로드가 가능합니다.
        </div>
      ) : null}

      <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
        <h2 className="font-semibold">카드 업로드</h2>
        <form className="mt-4 space-y-3" action="/my/create" method="post">
          <input type="hidden" name="owner_id" value={user.id} />
          <label className="block text-sm">
            <span className="text-slate-200">제목</span>
            <input
              name="title"
              required
              disabled={!canWrite}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">설명</span>
            <textarea
              name="description"
              rows={4}
              disabled={!canWrite}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">외부 링크</span>
            <input
              name="service_url"
              type="url"
              required
              disabled={!canWrite}
              placeholder="https://..."
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400 disabled:opacity-50"
            />
          </label>
          <button
            disabled={!canWrite}
            className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400 disabled:opacity-50 disabled:hover:bg-emerald-500"
          >
            업로드
          </button>
        </form>
      </div>

      <div className="space-y-3">
        <h2 className="font-semibold">내가 올린 카드 목록</h2>
        {cards.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 text-sm text-slate-300">
            아직 올린 카드가 없습니다.
          </div>
        ) : (
          <div className="space-y-3">
            {cards.map((card) => (
              <div key={card.id} className="rounded-xl border border-slate-800 bg-slate-900/30 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="font-semibold">{card.title}</div>
                    {card.description ? (
                      <div className="mt-1 text-sm text-slate-300">{card.description}</div>
                    ) : null}
                    <a className="mt-2 block truncate text-xs text-slate-500 underline" href={card.service_url}>
                      {card.service_url}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/my/edit/${card.id}`}
                      className={`rounded-md border border-slate-700 px-3 py-1 text-sm hover:bg-slate-900 ${
                        !canWrite ? "pointer-events-none opacity-50" : ""
                      }`}
                      aria-disabled={!canWrite}
                      tabIndex={!canWrite ? -1 : 0}
                    >
                      수정
                    </Link>
                    <form action="/my/delete" method="post">
                      <input type="hidden" name="id" value={card.id} />
                      <button
                        disabled={!canWrite}
                        className="rounded-md border border-slate-700 px-3 py-1 text-sm hover:bg-slate-900 disabled:opacity-50"
                      >
                        삭제
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
