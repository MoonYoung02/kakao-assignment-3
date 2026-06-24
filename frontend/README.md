# Todo Frontend

Next.js App Router와 FastAPI Todo API를 연동한 Todo 앱입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000/todos`로 접속합니다.

프론트엔드는 `.env.local`의 `BACKEND_URL` 값으로 FastAPI 서버에 요청합니다.

```env
BACKEND_URL=http://localhost:8000
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

## 구현 기능

- Todo 목록 조회
- Todo 생성
- Todo 수정
- Todo 완료 / 완료 취소
- Todo 삭제
- 전체 / 진행 중 / 완료 필터
- 검색
- 빈 목록 상태 화면
- 로딩 및 에러 화면
- Next.js Route Handler를 통한 FastAPI 프록시
- Server Actions를 통한 생성, 수정, 삭제, 완료 상태 변경

## 주요 구조

```txt
app/
├── api/todos/route.ts
├── api/todos/[todoId]/route.ts
├── todos/page.tsx
├── todos/new/page.tsx
├── todos/[todoId]/page.tsx
├── todos/loading.tsx
├── todos/error.tsx
├── actions.ts
├── components/
└── lib/todos.ts
```
