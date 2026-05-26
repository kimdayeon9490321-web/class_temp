# 스마트 온실 과제 공유 플랫폼 (Next.js + Supabase)

학생이 만든 농업 서비스를 **카드 형태로 업로드**하고, 로그인한 사용자들이 **열람/공유**할 수 있는 웹 플랫폼입니다.

## 기능
- 로그인 후 과제(카드) 업로드: 제목/설명/외부 링크
- 카드 그리드로 전체 과제 한눈에 보기
- 카드 클릭 시 외부 서비스 링크로 이동
- 본인이 올린 카드만 수정/삭제 가능 (RLS)
- 학교 도메인 계정은 `student`, 외부 계정은 `viewer`로 구분 (기본 정책)

## 로컬 실행(준비물)
- Node.js 20+ / npm
- Supabase 프로젝트

## 환경변수
`smartgreenhouse-platform/.env.local` 생성:
```
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

## 설치/실행
```
npm install
npm run dev
```

## Vercel 배포
Vercel에 GitHub 저장소를 연결해 배포할 수 있습니다. 자세한 순서는 `DEPLOYMENT.md`를 참고하세요.

## DB 세팅 (Supabase SQL)
`supabase/migrations/0001_init.sql`을 Supabase SQL Editor에서 실행하거나 Supabase CLI로 적용하세요.

추가로, 같은 파일 안의 `school_domains` 값을 학교 도메인으로 확인/수정하세요. (현재: `cnu.ac.kr`, `o.cnu.ac.kr`)
