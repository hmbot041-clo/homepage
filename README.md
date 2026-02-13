# 꿈꾸는 학원 홈페이지 (Next.js)

꿈꾸는 학원 홍보용 원페이지 랜딩 프로젝트입니다.

## 기술 스택
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Vercel Analytics / Speed Insights

## 로컬 실행
```bash
npm install
npm run dev
```
브라우저에서 `http://localhost:3000` 접속

## 빌드 / 린트
```bash
npm run lint
npm run build
```

## 환경변수
`.env.local` 파일에 아래 값을 설정합니다.

```bash
# 필수
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# 선택: 상담 접수 Slack 전송
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...

# 선택: 상담 접수 이메일 전송(설정 시에만 동작)
RESEND_API_KEY=re_...
LEAD_TO_EMAIL=you@example.com
```

추가 권장:
- Node 20+ 사용 (`engines.node >= 20` 설정됨)

## Vercel 배포
1. Vercel에서 Git 저장소 Import
2. Project Settings > Environment Variables에 환경변수 등록
3. 배포 후 `NEXT_PUBLIC_SITE_URL`을 실제 도메인으로 설정
4. 재배포하여 메타데이터/사이트맵 기준 URL 반영

## 문의 접수 동작
- 폼 제출 경로: `POST /api/lead`
- 스팸 방지: honeypot + 최소 작성 시간 체크
- 처리 우선순위:
  1. `SLACK_WEBHOOK_URL` 설정 시 Slack 전송
  2. Slack 없고 `RESEND_API_KEY` + `LEAD_TO_EMAIL` 설정 시 이메일 전송
  3. 둘 다 없으면 서버 `console.log`로 기록
- 성공 시 `/?sent=1#contact`로 303 리다이렉트

## 문의 접수 테스트
1. `npm run dev`
2. 메인 페이지 하단 상담 폼 입력
3. 제출 후 `/?sent=1#contact` 이동 및 성공 문구 확인
4. 설정값에 따라 Slack 또는 서버 로그에서 수신 여부 확인

## 주요 파일 구조
- `src/config/site.ts`: 학원 기본정보 단일 소스
- `src/app/page.tsx`: 원페이지 랜딩
- `src/app/privacy/page.tsx`: 개인정보처리방침
- `src/app/api/lead/route.ts`: 상담 접수 API
- `src/app/robots.ts`, `src/app/sitemap.ts`
- `src/components/*`: 섹션/CTA/폼 등 UI 컴포넌트
- `marketing/*`: 홍보/상담 에이전트 프롬프트 및 템플릿
