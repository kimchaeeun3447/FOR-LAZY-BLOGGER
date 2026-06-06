# AGENTS.md — LazyBlogger 프로젝트 지침

## 1. 프로젝트 컨텍스트
- **목적**: AI 에이전트 기반 맛집 블로그 초안 생성 및 텔레그램 알림 자동화 시스템 구축
- **권위 있는 명세**: 워크스페이스 루트 `SPEC.md`

## 2. 워크플로우 Preference
- **질문지 단계**: 모든 질문에 MVP 구현 효율성을 기준으로 추천안 `**(추천)**`을 1개 명시할 것.
- **Unit 분할**: 딱 2개 유닛(`backend`, `frontend`)으로 분할하여 속도 극대화.
- **Infrastructure Design**: 항상 **SKIP** (localhost only 제약)

## 3. 코드 / 빌드 약속
- **Backend**: Python 3.11+, FastAPI, Pydantic v2, google-generativeai, python-telegram-bot
- **Frontend**: React 18 + Vite + TypeScript (strict) + Tailwind
- **빌드 명령**:
  - Backend: `cd backend && pytest`
  - Frontend: `cd frontend && npm run build`