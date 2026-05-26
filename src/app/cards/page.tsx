import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { getProfileRoleOrNull } from "@/lib/supabase/profile"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"
import { SetupNotice } from "@/app/_components/SetupNotice"

export default async function CardsPage() {
  if (!getSupabaseEnvOrNull()) return <SetupNotice />
  const supabase = await createClient()

  const [{ data: cards }, role] = await Promise.all([
    supabase
      .from("cards")
      .select("id,title,description,service_url,created_at,owner_id")
      .order("created_at", { ascending: false }),
    getProfileRoleOrNull()
  ])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">전체 과제 카드</h1>
          <p className="mt-1 text-sm text-slate-300">카드를 클릭하면 외부 서비스 링크로 이동합니다.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">역할: {role ?? "unknown"}</span>
          <Link
            href="/my"
            className="rounded-md border border-slate-700 px-3 py-1 text-sm hover:bg-slate-900"
          >
            내 카드 관리
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(cards ?? []).map((card) => (
          <a
            key={card.id}
            href={card.service_url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-xl border border-slate-800 bg-slate-900/30 p-5 hover:border-slate-700"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-semibold group-hover:text-white">{card.title}</h2>
              <span className="rounded-md border border-slate-800 px-2 py-0.5 text-[11px] text-slate-400">
                OPEN
              </span>
            </div>
            {card.description ? (
              <p className="mt-2 line-clamp-4 text-sm text-slate-300">{card.description}</p>
            ) : (
              <p className="mt-2 text-sm text-slate-500">설명이 없습니다.</p>
            )}
            <p className="mt-4 truncate text-xs text-slate-500">{card.service_url}</p>
          </a>
        ))}
      </div>

      {cards?.length === 0 ? (
        <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5 text-sm text-slate-300">
          아직 등록된 카드가 없습니다. <Link className="underline" href="/my">내 카드</Link>에서 업로드해 주세요.
        </div>
      ) : null}
    </div>
  )
}
