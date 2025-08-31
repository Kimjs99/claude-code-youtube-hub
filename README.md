# Claude Code YouTube Hub

YouTube에서 Claude Code 관련 영상을 자동으로 수집하고 AI로 요약하여 제공하는 웹사이트입니다.

## 🚀 주요 기능

### 📺 자동 영상 수집
- 매일 1회 YouTube Data API를 통해 Claude Code 관련 영상 자동 수집
- 지능적인 키워드 매칭 및 관련성 점수 계산
- 중복 영상 제거 및 품질 필터링

### 🤖 AI 기반 요약
- Claude API를 활용한 영상 내용 요약 생성
- 핵심 포인트 및 주제 자동 분류
- 난이도 레벨 및 관련성 점수 평가

### 📊 분석 대시보드
- 실시간 영상 수집 통계
- 인기 채널 및 영상 분석
- 주간/월간 트렌드 시각화
- 수집 로그 및 성능 모니터링

### 🎯 고급 필터링
- 관련성 점수별 필터링
- 채널, 업로드 날짜, 조회수 기준 정렬
- 검색 및 카테고리 분류
- 즐겨찾기 기능

## 🛠 기술 스택

### Frontend
- **Next.js 15** - React 19 기반 풀스택 프레임워크
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 퍼스트 CSS 프레임워크
- **Lucide React** - 아이콘 라이브러리

### Backend
- **Next.js API Routes** - 서버리스 API
- **YouTube Data API v3** - 영상 데이터 수집
- **Claude API (Anthropic)** - AI 요약 생성

### Database
- **PostgreSQL** - 관계형 데이터베이스
- **Prisma** - 데이터베이스 ORM (옵션)

## 📦 설치 및 실행

### 1. 저장소 클론
```bash
git clone <repository-url>
cd claude-code-youtube-hub
```

### 2. 의존성 설치
```bash
npm install
```

### 3. 환경 변수 설정
`.env.local` 파일을 생성하고 다음 내용을 추가:

```bash
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/claude_code_youtube_hub"

# YouTube Data API v3
YOUTUBE_API_KEY="your_youtube_api_key_here"

# Claude API (Anthropic)
ANTHROPIC_API_KEY="your_anthropic_api_key_here"

# App Configuration
NEXT_PUBLIC_APP_URL="http://localhost:3000"
COLLECTION_SCHEDULE="0 9 * * *"

# Rate Limiting
YOUTUBE_API_QUOTA_LIMIT=10000
CLAUDE_API_RATE_LIMIT=100
```

### 4. 데이터베이스 설정
```bash
# PostgreSQL 데이터베이스 생성
createdb claude_code_youtube_hub

# 스키마 적용
psql claude_code_youtube_hub < schema.sql
```

### 5. 개발 서버 실행
```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속

## 🔑 API 키 발급

### YouTube Data API v3
1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 생성 또는 기존 프로젝트 선택
3. YouTube Data API v3 활성화
4. 자격 증명 생성 (API 키)
5. API 키 제한 설정 (YouTube Data API v3만 허용)

### Claude API (Anthropic)
1. [Anthropic Console](https://console.anthropic.com/) 접속
2. 계정 생성 및 로그인
3. API 키 생성
4. 사용량 한도 설정

## 📝 사용법

### 영상 수집
- **자동 수집**: 매일 정해진 시간에 자동으로 실행
- **수동 수집**: 대시보드의 "Collect Now" 버튼 클릭
- **API 호출**: `POST /api/collect` 엔드포인트 사용

### 영상 브라우징
- 메인 페이지에서 수집된 영상 목록 확인
- 필터 및 정렬 옵션 활용
- 썸네일 클릭으로 YouTube에서 직접 시청

### 대시보드 활용
- `/dashboard` 페이지에서 종합적인 통계 확인
- 인기 영상 및 채널 분석
- 수집 성능 및 API 사용량 모니터링

## 🗂 프로젝트 구조

```
claude-code-youtube-hub/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API 라우트
│   │   │   ├── collect/       # 영상 수집 API
│   │   │   ├── videos/        # 영상 데이터 API
│   │   │   └── dashboard/     # 대시보드 API
│   │   ├── dashboard/         # 대시보드 페이지
│   │   ├── globals.css        # 글로벌 CSS
│   │   ├── layout.tsx         # 루트 레이아웃
│   │   └── page.tsx          # 메인 페이지
│   ├── components/            # React 컴포넌트
│   │   ├── VideoCard.tsx     # 영상 카드 컴포넌트
│   │   └── VideoGrid.tsx     # 영상 그리드 컴포넌트
│   └── lib/                  # 유틸리티 라이브러리
│       ├── youtube.ts        # YouTube API 서비스
│       ├── claude.ts         # Claude API 서비스
│       └── collector.ts      # 영상 수집 서비스
├── schema.sql                # 데이터베이스 스키마
├── .env.local               # 환경 변수 (gitignore)
├── package.json             # 의존성 및 스크립트
└── README.md               # 프로젝트 문서
```

## 🔧 개발

### 코드 스타일
- ESLint 및 Prettier 사용
- TypeScript strict 모드
- 컴포넌트는 PascalCase
- 함수는 camelCase

### 빌드 및 배포
```bash
# 프로덕션 빌드
npm run build

# 빌드된 앱 실행
npm start

# 린팅
npm run lint
```

## 📊 API 엔드포인트

### 영상 수집
- `POST /api/collect` - 영상 수집 실행
- `GET /api/collect` - 수집 통계 조회

### 영상 데이터
- `GET /api/videos` - 영상 목록 조회 (페이지네이션 지원)
- `POST /api/videos` - 영상 액션 (좋아요, 승인, 거절)

### 대시보드
- `GET /api/dashboard` - 대시보드 데이터 조회
- `POST /api/dashboard` - 관리 액션 실행

## ⚡ 성능 최적화

### 캐싱 전략
- API 응답 캐싱 (Redis 권장)
- 이미지 최적화 (Next.js Image 컴포넌트)
- 정적 생성 (ISR 사용)

### 데이터베이스 최적화
- 인덱스 설정 (youtube_id, published_at, relevance_score)
- 페이지네이션으로 대용량 데이터 처리
- 배치 처리로 API 호출 최소화

## 🚨 문제 해결

### 자주 발생하는 오류

#### YouTube API 할당량 초과
```
Error: quotaExceeded
```
**해결**: API 키 할당량 확인 또는 추가 키 사용

#### Claude API 인증 실패
```
Error: invalid x-api-key
```
**해결**: `.env.local`의 `ANTHROPIC_API_KEY` 확인

#### 데이터베이스 연결 오류
```
Error: connection refused
```
**해결**: PostgreSQL 서버 상태 및 `DATABASE_URL` 확인

## 🤝 기여하기

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자세한 내용은 [LICENSE](LICENSE) 파일 참조

## 📞 지원

문제가 발생하거나 질문이 있으시면:
- GitHub Issues 생성
- [Claude Code 문서](https://docs.anthropic.com/en/docs/claude-code) 참조
- [YouTube Data API 문서](https://developers.google.com/youtube/v3) 확인

---

**Claude Code YouTube Hub**로 Claude Code 관련 최신 콘텐츠를 놓치지 마세요! 🚀
