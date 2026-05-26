import "./globals.css"
import type { Metadata } from "next"
import Link from "next/link"
import { getUser } from "@/lib/supabase/auth"

export const metadata: Metadata = {
  title: "스마트 온실 과제 공유",
  description: "스마트 온실 모델링 수업 과제(농업 서비스) 공유 플랫폼"
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser()

  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <Link href="/" className="font-semibold">
              스마트 온실 과제 공유
            </Link>
            <nav className="flex items-center gap-3 text-sm text-slate-200">
              <Link href="/cards" className="hover:text-white">
                전체 카드
              </Link>
              {user ? (
                <>
                  <Link href="/my" className="hover:text-white">
                    내 카드
                  </Link>
                  <form action="/auth/signout" method="post">
                    <button className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-900">
                      로그아웃
                    </button>
                  </form>
                </>
              ) : (
                <Link
                  href="/login"
                  className="rounded-md border border-slate-700 px-3 py-1 hover:bg-slate-900"
                >
                  로그인
                </Link>
              )}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="mx-auto max-w-5xl px-4 pb-10 text-xs text-slate-500">
          Supabase RLS로 수정/삭제 권한을 강제합니다.
        </footer>
      </body>
    </html>
  )
}

