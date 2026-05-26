export function SetupNotice() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-6">
      <h1 className="text-xl font-semibold">Supabase 설정이 필요해요</h1>
      <p className="mt-2 text-sm text-slate-300">
        아직 <code className="rounded bg-slate-950 px-1.5 py-0.5">.env.local</code>에 Supabase 환경변수가 없어서
        앱이 DB/인증 기능을 사용할 수 없습니다.
      </p>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-slate-300">
        <li>
          <code className="rounded bg-slate-950 px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_URL</code>
        </li>
        <li>
          <code className="rounded bg-slate-950 px-1.5 py-0.5">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>
        </li>
      </ul>
      <p className="mt-4 text-sm text-slate-300">
        설정 파일: <code className="rounded bg-slate-950 px-1.5 py-0.5">smartgreenhouse-platform/.env.local</code>
        (방법은 <code className="rounded bg-slate-950 px-1.5 py-0.5">README.md</code> 참고)
      </p>
    </div>
  )
}
