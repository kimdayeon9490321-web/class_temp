# Vercel 배포 가이드 (GitHub → Vercel)

## 1) Vercel에 프로젝트 Import
1. Vercel 대시보드 → **Add New… → Project**
2. GitHub 연결/권한 승인
3. 저장소 `kimdayeon9490321-web/class_temp` 선택 → **Import**
4. Framework: **Next.js** 자동 감지 → **Deploy**

## 2) Vercel 환경변수 추가 (필수)
Vercel → Project → **Settings → Environment Variables**
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

추가 후 **Redeploy**(또는 새 커밋 푸시)하면 배포에 반영됩니다.

## 3) Supabase Redirect URL 설정 (권장)
Supabase → Auth 설정에서 다음을 허용 목록에 추가하세요.
- `http://localhost:3000`
- `https://<vercel-배포-도메인>`

## 4) DB/RLS 적용
Supabase SQL Editor에서 `supabase/migrations/0001_init.sql`을 실행하세요.

