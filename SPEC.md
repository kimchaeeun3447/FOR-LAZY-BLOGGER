# LazyBlogger — 프로젝트 명세 (SPEC)

> **"귀찮은 맛집 블로그 포스팅, 사진과 위치만 주면 AI가 알아서 초안 배달"**
> 사용자가 맛집 사진과 네이버 지도 상호명을 입력하면, AI가 네이버 블로그 라벨과 이미지 배치 가이드가 포함된 마크다운 초안을 생성하고 텔레그램으로 업로드 독촉 알림을 보내는 단일 사용자 자동화 앱.
>
> 본 문서는 **요구사항 (WHAT / WHY)** 을 정의한다. 구현 디테일은 코드가 SOT.

---

## 1. 개요

- **목적**: 맛집 사진 분석 및 위치 기반 정보를 결합하여 네이버 블로그 최적화 포스팅 자동 생성 및 업로드 리마인드 알림
- **사용자**: 블로그를 운영하고 싶지만 글쓰기가 극도로 귀찮은 직장인 (자기계발/갓생 목적)
- **핵심 가치**: 이미지 멀티모달 분석 + 블로그 친화적 문체 생성 + 자동 알림을 통한 실행력 강제
- **배포 모델**: localhost only (단일 사용자 데모)
- **언어**: 한국어 UI 및 한국어 콘텐츠 전용

---

## 2. 기술 스택 / 의존성 정책

### 채택 기술
Backend:   Python 3.11+ / FastAPI / Pydantic v2 / Pillow (이미지 처리)
Frontend:  React 18 / Vite / TypeScript (strict) / Tailwind CSS / Zustand
AI Engine: Google Gemini API (gemini-pro 및 gemini-pro-vision 활용)
데이터:    로컬 SQLite (포스팅 히스토리 및 대기열 관리)

### 금지

- ❌ 네이버 블로그 자동 로그인/직접 하이재킹 업로드 (네이버 보안 정책 우회 금지, 복사-붙여넣기용 초안 생성만 허용)
- ❌ 외부 클라우드 DB / 유저 인증 시스템
- ❌ 배포 인프라 (localhost dev 서버만 사용)

### 디렉토리 구조
lazyblogger/
├── backend/          # FastAPI + Gemini API 연동 + 텔레그램 발송
├── frontend/         # React + Vite SPA (초안 확인 및 복사 UI)
├── data/             # history.db (SQLite 파일)
├── SPEC.md           # 본 문서
└── AGENTS.md         # 프로젝트 preference
---

## 3. 데이터 구조 (SQLite)

### `posts` 테이블
- `id`: INTEGER (PK)
- `store_name`: VARCHAR (상호명)
- `created_at`: DATETIME (생성 일시)
- `content_markdown`: TEXT (AI가 생성한 블로그 초안)
- `status`: VARCHAR ('PENDING', 'NOTIFIED', 'COMPLETED')

---

## 4. 기능 요구사항

### FR-1 입력 (Frontend)
- **이미지 업로드**: 드래그 앤 드롭으로 맛집 사진 최대 5장 업로드 기능 (P0)
- **위치 입력**: 텍스트 인풋으로 맛집 상호명 또는 네이버 지도 링크 입력 (P0)
- **제출**: "초안 생성하기" 버튼 클릭 시 백엔드로 멀티파트(Multipart) 데이터 전송 (P0)

### FR-2 AI 콘텐츠 생성 (Backend)
- **이미지 분석**: Gemini API를 통해 업로드된 사진 속 음식의 종류, 특징, 분위기 분석 (P0)
- **본문 생성**: 이모지가 풍부하고 친근한 말투(블로그 톤앤매너)로 서론-본론-결론 구조의 포스팅 생성 (P0)
- **레이아웃 구조화**: 본문 중간에 `[사진 1 위치]`, `[네이버 지도 위치]` 가이드를 명확히 삽입한 마크다운 문장 출력 (P0)

### FR-3 채찍질 알림 및 초안 배달 (P1)
- 초안 생성이 완료되면 텔레그램 봇 API(Telegram Bot API)를 호출하여 사용자에게 메시지 전송
- **알림 문구 예시**: `"🚨 이번 달 N번째 맛집 포스팅 초안 배달 완료! 게으름 피우지 말고 5분만 투자해서 복사해 올리삼요! 링크: http://localhost:5173/posts/{id}"`

### FR-4 초안 뷰어 및 복사 기능 (P1)
- 알림 링크를 타고 들어오면 생성된 마크다운을 렌더링해 주는 깔끔한 글래스모피즘 패널 UI
- 원클릭 "본문 전체 복사" 버튼 제공

---

## 5. API 명세

### `POST /api/posts/generate`
- **Request**: `Multipart/form-data` (images: File[], store_name: String)
- **Response**: `{"id": 1, "status": "SUCCESS", "message": "초안 생성 및 알림 완료"}`

---

## 6. 비기능 요구사항 (NFR)

- **응답 시간**: 이미지 분석 및 포스팅 생성 후 알림 발송까지 총 15초 이내 완료
- **UI 디자인**: 딥 바이올렛/다크 그레이 네온 톤 배경, 글래스모피즘 카드 레이아웃

---

## 7. 검증 시나리오

1. 맛집 고기 사진 2장과 "하남돼지집 강남점" 입력 후 제출
2. 15초 내에 텔레그램으로 독촉 알림 및 로컬 웹 링크 수신 확인
3. 링크 접속 시 `[사진 1 위치]` 등이 포함된 한국어 블로그 본문이 정상 출력되는지 검증