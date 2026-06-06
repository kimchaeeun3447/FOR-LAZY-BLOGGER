# 🍽️ LazyBlogger — AI 맛집 블로그 자동화 시스템

> "귀찮은 맛집 블로그 포스팅, 사진과 위치만 주면 AI가 알아서 초안 배달"

---

## 📌 프로젝트 소개

LazyBlogger는 **AI 에이전트 기반 맛집 블로그 초안 생성 및 텔레그램 알림 자동화 시스템**입니다.

맛집 사진을 업로드하고 상호명만 입력하면:
1. **Google Gemini AI**가 사진을 분석하여 네이버 블로그에 최적화된 포스팅 초안을 자동 생성
2. **텔레그램 봇**이 "초안 완성됐으니 빨리 올려!" 하고 독촉 알림을 발송
3. 생성된 초안을 **원클릭 복사**하여 네이버 블로그에 바로 붙여넣기 가능

---

## 🎯 목적

- 블로그를 운영하고 싶지만 글쓰기가 극도로 귀찮은 사람을 위한 자동화 도구
- AI가 사진 속 음식을 분석하고 블로그 친화적 문체로 포스팅 작성
- 텔레그램 알림으로 실행력 강제 (게으름 방지 채찍질 🔥)

---

## 🏗️ 기술 스택

| 구분 | 기술 |
|------|------|
| Backend | Python 3.11+ / FastAPI / Pydantic v2 |
| Frontend | React 18 / Vite / TypeScript / Tailwind CSS / Zustand |
| AI | Google Gemini API (이미지 분석 + 텍스트 생성) |
| 알림 | Telegram Bot API |
| 데이터베이스 | SQLite (로컬 저장) |

---

## 📂 프로젝트 구조

```
lazyblogger/
├── backend/                  # FastAPI 서버
│   ├── app/
│   │   ├── main.py           # API 엔드포인트
│   │   ├── config.py         # 환경변수 설정
│   │   ├── database.py       # SQLite 관리
│   │   ├── gemini_service.py # Gemini AI 연동
│   │   └── telegram_service.py # 텔레그램 알림
│   ├── .env.example          # 환경변수 템플릿
│   └── requirements.txt
├── frontend/                 # React SPA
│   ├── src/
│   │   ├── pages/
│   │   │   ├── HomePage.tsx      # 이미지 업로드 화면
│   │   │   └── PostViewPage.tsx  # 초안 뷰어 + 복사
│   │   ├── App.tsx / main.tsx
│   │   ├── api.ts            # API 호출
│   │   └── store.ts          # 상태관리 (Zustand)
│   └── package.json
├── data/                     # SQLite DB 저장 폴더
├── SPEC.md                   # 상세 기능 명세
├── AGENT.md                  # 프로젝트 지침
└── README.md                 # 본 문서
```

---

## ⚙️ 사전 준비

### 필수 설치
- **Python 3.11+**: https://python.org
- **Node.js 18+**: `brew install node` (macOS)

### API 키 발급 (3개)

| 키 | 발급처 | 방법 |
|----|--------|------|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/app/apikey) | Create API Key 클릭 |
| `TELEGRAM_BOT_TOKEN` | 텔레그램 @BotFather | `/newbot` → 토큰 복사 |
| `TELEGRAM_CHAT_ID` | 텔레그램 @userinfobot | 아무 메시지 → 숫자 ID 확인 |

---

## 🚀 기동 방법 (Getting Started)

### 1단계: Backend 실행

```bash
cd backend

# 가상환경 생성 및 활성화
python3 -m venv venv
source venv/bin/activate

# 의존성 설치
pip install -r requirements.txt

# 환경변수 설정
cp .env.example .env
# .env 파일을 열어 API 키 3개 입력

# 서버 실행
uvicorn app.main:app --reload --port 8000
```

### 2단계: Frontend 실행

```bash
cd frontend

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

### 3단계: 접속

- **웹 UI**: http://localhost:5173
- **API 문서 (Swagger)**: http://localhost:8000/docs

---

## 📖 사용 방법

1. http://localhost:5173 접속
2. 맛집 사진을 드래그 앤 드롭 (최대 5장)
3. 상호명 또는 네이버 지도 링크 입력
4. **"🚀 초안 생성하기"** 클릭
5. AI가 블로그 초안을 생성하고 텔레그램으로 알림 전송
6. 생성된 초안 확인 후 **"📋 본문 전체 복사"** 클릭
7. 네이버 블로그 에디터에 붙여넣기 → 사진 배치 후 발행!

---

## 🔒 보안 참고

- `.env` 파일은 `.gitignore`에 등록되어 Git에 올라가지 않습니다
- API 키가 포함된 파일은 절대 커밋하지 마세요
- `.env.example`은 키 값 없이 구조만 보여주는 템플릿입니다

---

## 📡 API 명세

| Method | Endpoint | 설명 |
|--------|----------|------|
| POST | `/api/posts/generate` | 이미지 + 상호명 → 초안 생성 |
| GET | `/api/posts/{id}` | 특정 포스트 조회 |
| GET | `/api/posts` | 전체 포스트 목록 |

---

## 라이선스

개인 프로젝트 / 학습 목적
