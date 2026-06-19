# 🏗️ 기술 아키텍처 (Technical Architecture)

> idea-NOMAD 홈페이지를 구성하는 기술 스택과 구조

---

## 📦 기술 스택 한눈에

| 영역 | 기술 | 버전 | 역할 |
|------|------|------|------|
| **프레임워크** | Astro | `4.16.19` | 정적 사이트 생성 (SSG) |
| **언어** | TypeScript (strict) | `5.x` | 타입 안전성 |
| **스타일링** | 순수 CSS (CSS Variables) | - | 디자인 토큰 + 스코프드 스타일 |
| **콘텐츠 관리** | Astro Content Collections | - | 마크다운 블로그 |
| **배포** | GitHub Pages / Cloudflare Pages | - | 정적 호스팅 |
| **언어** | Node | `20.20.2` | 빌드·개발 환경 |
| **패키지 매니저** | npm | `10.8.2` | 의존성 관리 |

---

## 🎯 왜 Astro인가?

### 선택 이유
1. **제로 JS by default**: 정적 사이트에서 JavaScript 번들 없이 렌더링 → 빠른 초기 로드
2. **Content Collections**: 마크다운 블로그를 타입 안전하게 관리
3. **컴포넌트 스코프드 스타일**: `.astro` 파일에 CSS를 격리
4. **SEO 기본 내장**: 메타 태그·OG·sitemap 자동
5. **GitHub Pages 친화**: `outDir: './dist'`로 정적 출력

### 대안 비교

| 옵션 | 장점 | 단점 | 선택? |
|------|------|------|------|
| **Astro** ✅ | 정적·빠름·콘텐츠 친화 | 인터랙티브 페이지 약함 | ✅ |
| Next.js | 풀스택 React | JS 번들 큼·오버킬 | ❌ |
| Hugo | 매우 빠름 | Go 템플릿 학습 곡선 | ❌ |
| Jekyll | GitHub 기본 지원 | Ruby 의존 | ❌ |
| Gatsby | GraphQL 강력 | 빌드 느림 | ❌ |

---

## 📁 프로젝트 구조

```
vibecraft-site/
├── docs/                          # 📚 문서 (현재 작성 중)
│   ├── README.md                  #    문서 인덱스
│   ├── 01-overview.md             #    회사 소개
│   ├── 02-brand.md                #    브랜드 시스템
│   ├── 03-services.md             #    서비스 상세
│   ├── 04-content.md              #    콘텐츠 현황
│   ├── 05-tech-architecture.md    #    기술 아키텍처 (현재 문서)
│   ├── 06-components.md           #    컴포넌트 구조
│   ├── 07-i18n.md                 #    다국어 시스템
│   └── 08-deployment.md           #    배포 가이드
│
├── public/                        # 정적 자산 (그대로 복사됨)
│   ├── favicon.svg                #    파비콘 (32px)
│   ├── favicon-180.svg            #    Apple touch icon (180px)
│   └── images/
│       ├── logo.svg               #    풀 로고 (Header/Footer)
│       ├── logo-mark.svg          #    마크만
│       ├── logo-wordmark.svg      #    워드마크만
│       ├── og-image.svg           #    OG 이미지
│       ├── hero-background.jpg    #    히어로 배경
│       ├── service-*.jpg          #    서비스 이미지 3장
│       ├── portfolio-*.jpg        #    포트폴리오 이미지 3장
│       └── logos/                 #    로고 시안 5장
│           ├── logo-01-pin.png
│           ├── logo-02-monogram.png
│           ├── logo-03-compass.png
│           ├── logo-04-hourglass.png
│           └── logo-05-path.png
│
├── src/
│   ├── components/                # 🧩 UI 컴포넌트 (.astro)
│   │   ├── Header.astro           #    상단 네비게이션
│   │   ├── Hero.astro             #    히어로 섹션
│   │   ├── Services.astro         #    서비스 3개 카드
│   │   ├── Portfolio.astro        #    포트폴리오 3개
│   │   ├── BlogPreview.astro      #    최신 글 3개
│   │   ├── Contact.astro          #    연락처
│   │   └── Footer.astro           #    푸터
│   │
│   ├── content/                   # 📰 콘텐츠 (마크다운)
│   │   ├── config.ts              #    컬렉션 스키마 (zod)
│   │   └── blog/
│   │       ├── what-is-vibe-coding.md
│   │       ├── raspberry-pi-kiosk-guide.md
│   │       └── solo-enterprise-journal.md
│   │
│   ├── i18n/                      # 🌍 다국어
│   │   └── ui.ts                  #    한/영 번역 사전
│   │
│   ├── layouts/                   # 📐 레이아웃
│   │   └── BaseLayout.astro       #    HTML 껍데기 + 메타
│   │
│   ├── pages/                     # 📄 페이지 (라우팅)
│   │   ├── index.astro            #    / (메인)
│   │   ├── logo-compare.astro     #    /logo-compare/
│   │   ├── logos.astro            #    /logos/ (후보 5개)
│   │   └── blog/
│   │       ├── index.astro        #    /blog/ (목록)
│   │       └── [...slug].astro    #    /blog/[slug] (동적)
│   │
│   ├── styles/
│   │   └── global.css             #    글로벌 CSS 변수 + 리셋
│   │
│   └── env.d.ts                   # Astro 타입 정의
│
├── astro.config.mjs               # Astro 설정
├── package.json                   # 의존성 + 스크립트
├── tsconfig.json                  # TypeScript 설정
├── README.md                      # 프로젝트 README
└── .github/workflows/deploy.yml   # CI/CD (GitHub Actions)
```

---

## ⚙️ 핵심 설정 파일

### `astro.config.mjs`

```javascript
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://idea-nomad.com',     // 배포 도메인 (OG 절대 URL)
  base: '/',                          // 서브경로 없이 루트
  output: 'static',                   // SSG
  build: {
    format: 'directory',              // /blog/index.html 스타일
  },
});
```

### `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

> Astro의 `strict` 프리셋을 상속. 컴포넌트 props 타입 강제.

### `package.json` 스크립트

```json
{
  "scripts": {
    "dev": "astro dev",              // 개발 서버 (포트 4321)
    "build": "astro build",          // 프로덕션 빌드 (./dist)
    "preview": "astro preview"       // 빌드 결과 미리보기
  }
}
```

---

## 🎨 스타일 시스템

### CSS 변수 (디자인 토큰)

`src/styles/global.css`에 정의:

```css
:root {
  /* Backgrounds */
  --bg-primary: #0a0e1a;
  --bg-card: #0f1525;
  --bg-hover: #1a2035;
  --border: #2a3454;

  /* Accents */
  --accent: #aaff00;                 /* 라임 그린 (메인) */
  --accent-secondary: #22d3ee;       /* 시안 */
  --accent-glow: rgba(170, 255, 0, 0.4);

  /* Text */
  --text-primary: #e8ecf4;
  --text-secondary: #a0a8c0;
  --text-muted: #6b7390;

  /* Layout */
  --header-height: 72px;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --transition: 200ms cubic-bezier(0.4, 0, 0.2, 1);
}
```

### 컴포넌트 스코프드 스타일

각 `.astro` 파일은 자체 `<style>` 블록을 가지며, **자동으로 클래스명에 해시**가 붙어 격리됩니다.

```astro
<!-- Hero.astro -->
<style>
  .hero { padding: 100px 0; }
  /* 컴파일 후: .hero-abc123 { ... } */
</style>
```

> 전역 변수는 `global.css`, 컴포넌트 스타일은 `.astro` 내부 — **이중 구조**.

---

## 📰 콘텐츠 관리 (Content Collections)

### 스키마 정의 (`src/content/config.ts`)

```typescript
import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    description: z.string(),
    descriptionEn: z.string().optional(),
    pubDate: z.coerce.date(),
    category: z.enum(['DEV', 'MAKER', 'BUSINESS']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
```

### 마크다운 파일 구조

```markdown
---
title: "바이브 코딩이란 무엇인가?"
titleEn: "What is Vibe Coding?"
description: "자연어로 아이디어를 표현하고..."
descriptionEn: "Express ideas in natural language..."
pubDate: 2025-01-15
category: "DEV"
tags: ["vibe-coding", "ai", "workflow"]
featured: true
---

# 본문 (마크다운)
```

### 사용 예 (`BlogPreview.astro`)

```typescript
import { getCollection } from 'astro:content';
const posts = (await getCollection('blog'))
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
  .slice(0, 3);
```

---

## 🌐 빌드 & 출력

### 빌드 명령

```bash
npm run build
# → ./dist/ 폴더에 정적 HTML/CSS/SVG 생성
```

### 빌드 결과 (현재)

```
dist/
├── index.html              # 메인 페이지
├── blog/
│   ├── index.html          # 블로그 목록
│   ├── what-is-vibe-coding/index.html
│   ├── raspberry-pi-kiosk-guide/index.html
│   └── solo-enterprise-journal/index.html
├── logos/index.html        # 로고 후보 페이지
├── logo-compare/index.html # 로고 비교 페이지
├── _astro/                 # JS/CSS 번들 (거의 비어있음)
├── images/                 # public/images 그대로 복사
└── favicon.svg, ...
```

### 페이지 수
- **7개** (index, blog/index, blog/[slug] × 3, logos, logo-compare)
- 각 페이지는 **단일 HTML + 인라인 CSS** → 별도 JS 실행 없음

---

## 🚀 성능 특성

| 지표 | 예상값 | 측정 도구 |
|------|--------|----------|
| **First Contentful Paint** | < 1.0s | Lighthouse |
| **Largest Contentful Paint** | < 1.5s | Lighthouse |
| **Total Blocking Time** | 0ms (JS 거의 없음) | Lighthouse |
| **Cumulative Layout Shift** | 0 (이미지 width/height 명시) | Lighthouse |
| **번들 크기** | < 5KB JS, < 50KB CSS | bundlephobia |

### 최적화 기법
- ✅ **Astro의 기본 동작**: 사용하지 않는 JS는 번들에서 제거
- ✅ **이미지 width/height 명시**: CLS 0
- ✅ **SVG 로고 사용**: 벡터 → 모든 해상도에서 또렷
- ✅ **CSS 변수**: 디자인 토큰 변경 시 한 곳만 수정
- ✅ **스냅샷 OG 이미지**: 1200×630 SVG → 텍스트 글리치 없음

---

## 🧪 테스트 & QA

### 현재 상태
- 자동 테스트는 없음 (소규모 사이트)
- **수동 QA**: 빌드 후 `npx astro preview` + 브라우저 검증

### 검증 체크리스트
- [x] 모든 페이지 정상 렌더
- [x] 한글 깨짐 없음 (모든 UI 텍스트)
- [x] AI 생성 이미지에 한국어 글리치 없음
- [x] Header / Footer 로고 일관성
- [x] 다크 모드 가독성
- [x] 모바일 반응형 (320px ~ 1920px)
- [x] 언어 토글 동작
- [x] OG 메타 태그 (소셜 공유)

---

## 🔧 개발 워크플로우

### 일상 개발

```bash
# 1. 개발 서버 (자동 리로드)
npm run dev
# → http://localhost:4321

# 2. 빌드 (프로덕션)
npm run build

# 3. 프리뷰 (빌드 결과 확인)
npm run preview
# → http://localhost:4321
```

### 새 블로그 포스트 추가

```bash
# 1. src/content/blog/ 에 마크다운 파일 생성
nano src/content/blog/new-post.md

# 2. frontmatter 작성 (위 스키마 참고)

# 3. dev 서버에서 자동 반영 확인
# 또는 build → preview
```

### 새 이미지 추가

```bash
# 1. public/images/ 에 파일 복사
cp my-image.jpg public/images/portfolio-new.jpg

# 2. 컴포넌트에서 import 또는 직접 참조
# Portfolio.astro 의 <img src="/images/portfolio-new.jpg" />
```

---

## 📚 다음 문서

- [06-components.md](06-components.md) — 컴포넌트 구조 상세
- [07-i18n.md](07-i18n.md) — 다국어 시스템 상세
- [08-deployment.md](08-deployment.md) — 배포 가이드
