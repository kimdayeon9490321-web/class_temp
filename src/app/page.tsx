import Link from "next/link"
import { getUser } from "@/lib/supabase/auth"

export default async function HomePage() {
  const user = await getUser()

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
        <h1 className="text-2xl font-semibold">스마트 온실 모델링 과제 공유 플랫폼</h1>
        <p className="mt-2 text-slate-300">
          학생이 만든 농업 서비스(웹/앱/API)를 카드로 업로드하고, 로그인한 사용자들이 한눈에 열람할 수 있어요.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href={user ? "/cards" : "/login"}
            className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400"
          >
            전체 카드 보기
          </Link>
          <Link
            href={user ? "/my" : "/login"}
            className="rounded-md border border-slate-700 px-4 py-2 text-sm font-medium hover:bg-slate-900"
          >
            내 카드 업로드/관리
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5">
          <h2 className="font-semibold">학생/외부 구분</h2>
          <p className="mt-2 text-sm text-slate-300">
            학교 도메인 이메일은 `student`, 그 외는 `viewer`로 자동 분류합니다. (DB migration의 `school_domain` 기준)
            `viewer`는 열람만 가능하고 업로드/수정/삭제는 막을 수 있어요.
          </p>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/30 p-5">
          <h2 className="font-semibold">권한 보장</h2>
          <p className="mt-2 text-sm text-slate-300">
            UI에서 숨기는 게 아니라, Supabase RLS로 “본인 카드만 수정/삭제”를 DB 레벨에서 강제합니다.
          </p>
        </div>
      </div>
    </div>
  )
}
