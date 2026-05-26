import { redirect } from "next/navigation"
import { getUser } from "@/lib/supabase/auth"
import { getSupabaseEnvOrNull } from "@/lib/supabase/env"
import { SetupNotice } from "@/app/_components/SetupNotice"

export default async function LoginPage() {
  if (!getSupabaseEnvOrNull()) return <SetupNotice />
  const user = await getUser()
  if (user) redirect("/cards")

  return (
    <div className="mx-auto max-w-md space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
        <h1 className="text-xl font-semibold">로그인</h1>
        <p className="mt-2 text-sm text-slate-300">
          이메일/비밀번호로 로그인합니다. (Supabase Auth)
        </p>

        <form className="mt-5 space-y-3" action="/auth/signin" method="post">
          <label className="block text-sm">
            <span className="text-slate-200">이메일</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">비밀번호</span>
            <input
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <button className="w-full rounded-md bg-emerald-500 py-2 text-sm font-medium text-emerald-950 hover:bg-emerald-400">
            로그인
          </button>
        </form>

        <hr className="my-5 border-slate-800" />

        <h2 className="text-sm font-semibold">처음이신가요?</h2>
        <form className="mt-3 space-y-3" action="/auth/signup" method="post">
          <label className="block text-sm">
            <span className="text-slate-200">이메일</span>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <label className="block text-sm">
            <span className="text-slate-200">비밀번호</span>
            <input
              name="password"
              type="password"
              required
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-400"
            />
          </label>
          <button className="w-full rounded-md border border-slate-700 py-2 text-sm font-medium hover:bg-slate-900">
            회원가입
          </button>
          <p className="text-xs text-slate-400">
            학교 도메인 계정은 자동으로 `student` 역할로 분류됩니다.
          </p>
        </form>
      </div>
    </div>
  )
}
