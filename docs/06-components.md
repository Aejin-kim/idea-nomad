# 🧩 컴포넌트 구조 (Components)

> idea-NOMAD 사이트의 UI 컴포넌트 구조와 책임

---

## 📋 컴포넌트 인벤토리

| # | 컴포넌트 | 파일 | 라인수 | 책임 |
|---|---------|------|-------|------|
| 1 | `BaseLayout` | `src/layouts/BaseLayout.astro` | ~63 | HTML 껍데기, 메타태그, OG, Header/Footer 배치 |
| 2 | `Header` | `src/components/Header.astro` | ~160 | 상단 네비, 로고, 언어 토글 |
| 3 | `Hero` | `src/components/Hero.astro` | ~250 | 히어로 섹션 (배경 이미지 + CTA) |
| 4 | `Services` | `src/components/Services.astro` | ~270 | 3개 서비스 카드 |
| 5 | `Portfolio` | `src/components/Portfolio.astro` | ~225 | 3개 포트폴리오 카드 |
| 6 | `BlogPreview` | `src/components/BlogPreview.astro` | ~180 | 최신 블로그 3개 |
| 7 | `Contact` | `src/components/Contact.astro` | ~170 | 연락처 + CTA |
| 8 | `Footer` | `src/components/Footer.astro` | ~130 | 푸터, 사이트맵, 카피라이트 |

---

## 1. BaseLayout

### 위치
`src/layouts/BaseLayout.astro`

### 책임
- `<html lang>` 동적 변경 (한/영)
- `<head>` 메타 태그 (title, description, OG, Twitter)
- Favicon, Apple touch icon, theme-color
- 글로벌 CSS import
- Header + Footer 자동 배치

### Props

```typescript
interface Props {
  title: string;           // 페이지 타이틀
  description?: string;    // 페이지 설명 (OG용)
  image?: string;          // OG 이미지 경로
  lang?: 'ko' | 'en';      // 강제 언어 설정
}
```

### 사용 예

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';
---
<BaseLayout title="블로그 — idea-NOMAD" description="개발 기록과 강의 노트">
  <main>...</main>
</BaseLayout>
```

### 메타 태그 자동 생성

```html
<title>{title} · idea-NOMAD</title>
<meta property="og:title" content={title} />
<meta property="og:url" content="https://idea-nomad.com{현재 경로}" />
<meta property="og:type" content="website" />
<meta name="twitter:card" content="summary_large_image" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="apple-touch-icon" href="/favicon-180.svg" />
<meta name="theme-color" content="#0a0e1a" />
```

---

## 2. Header

### 위치
`src/components/Header.astro`

### 책임
- 로고 (풀 SVG)
- 메인 네비게이션 (서비스 · 포트폴리오 · 블로그 · 문의하기)
- 언어 토글 버튼
- 모바일 햄버거 메뉴 (≤ 768px)
- 스크롤 시 sticky 고정

### Props
없음 (모든 데이터는 i18n에서)

### 주요 기능

| 기능 | 설명 |
|------|------|
| **로고** | `/images/logo.svg` 사용, 40px 높이 |
| **네비게이션** | 앵커 링크 + 페이지 링크 혼합 (`#services`, `/blog`) |
| **언어 토글** | 클릭 시 `setLang('ko' / 'en')` 호출 |
| **모바일 메뉴** | 햄버거 버튼 → 풀스크린 오버레이 |

### 스타일 하이라이트

```css
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10, 14, 26, 0.85);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}
```

---

## 3. Hero

### 위치
`src/components/Hero.astro`

### 책임
- 메인 히어로 섹션
- 배경 이미지 + 다크 오버레이 + ken-burns 애니메이션
- 메인 슬로건 + 보조 설명 + CTA 2개

### 사용 데이터
i18n 키: `heroBadge`, `heroTitle1/2/Accent`, `heroDesc`, `heroBtnPrimary/Secondary`

### 시각적 구성

```
┌─────────────────────────────────────────────┐
│  [배경 이미지 + 다크 오버레이 + ken-burns]  │
│                                              │
│        [개발자 · IT 강의 · 메이커] 배지       │
│                                              │
│        코드를 쓰고,                          │
│        가르치고,                             │
│        만들어 냅니다. ← NOMAD 그린 강조      │
│                                              │
│        실무 개발부터 IT 교육, ...             │
│                                              │
│   [🚀 강의/프로젝트 문의] [📁 포트폴리오]   │
│                                              │
└─────────────────────────────────────────────┘
```

### CSS 애니메이션

```css
.hero-bg {
  animation: ken-burns 20s ease-in-out infinite alternate;
}

@keyframes ken-burns {
  from { transform: scale(1) translate(0, 0); }
  to { transform: scale(1.1) translate(-2%, -2%); }
}
```

### z-index 레이어
- 배경 이미지: z=1
- 다크 오버레이: z=2
- 콘텐츠: z=3

---

## 4. Services

### 위치
`src/components/Services.astro`

### 책임
- 3개 서비스 카드 (소프트웨어 개발 · IT 교육 · 메이커)
- 각 카드에 이미지 헤더 + 제목 + 설명 + 태그들
- 2번 카드에 ⭐ "핵심 서비스" 배지

### 사용 데이터
i18n 키: `servicesBadge`, `servicesTitle`, `servicesDesc`, `service{1,2,3}{Title,Desc,Tag*}`

### 카드 구조

```html
<article class="service-card [featured]">
  <div class="service-image">
    <img src="..." />
    <div class="image-overlay"></div>
  </div>
  <div class="service-body">
    <h3>{title}</h3>
    <p>{desc}</p>
    <div class="tags">
      <span class="tag">{tag1}</span>
      ...
    </div>
  </div>
</article>
```

### 강조 배지 로직

```astro
{service.id === 2 && (
  <div class="featured-badge">
    <span class="lang-ko">⭐ 핵심 서비스</span>
    <span class="lang-en">⭐ Core Service</span>
  </div>
)}
```

### 그리드 레이아웃

```css
.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media (max-width: 900px) {
  .services-grid { grid-template-columns: 1fr; }
}
```

---

## 5. Portfolio

### 위치
`src/components/Portfolio.astro`

### 책임
- 3개 포트폴리오 사례 표시
- 각 카드: 이미지 + 카테고리 배지 + 제목 + 설명 + 자세히 보기 링크
- 2번 카드에 ⭐ "인기 강의" 배지

### 사용 데이터
i18n 키: `portfolioBadge`, `portfolioTitle`, `portfolioDesc`, `portfolio{1,2,3}{Title,Desc,Tag}`

### 카드 호버 효과

```css
.portfolio-card:hover .portfolio-image img {
  transform: scale(1.08);
}

.portfolio-card:hover {
  border-color: var(--accent);
  box-shadow: 0 0 40px rgba(170, 255, 0, 0.15);
}
```

### alt 텍스트 (한국어)

| 항목 | alt |
|------|-----|
| portfolio1 | "중소기업/소상공인 웹사이트 구축 사례" |
| portfolio2 | "입문자 대상 바이브 코딩 강의 현장" |
| portfolio3 | (별도 alt 사용) |

---

## 6. BlogPreview

### 위치
`src/components/BlogPreview.astro`

### 책임
- 최신 블로그 포스트 3개를 미리보기 카드로 표시
- "모든 글 보기 →" 링크

### Props
없음 (Astro Content Collections에서 직접 로드)

### 데이터 로딩

```typescript
import { getCollection } from 'astro:content';

const posts = (await getCollection('blog'))
  .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
  .slice(0, 3);
```

### 카테고리 배지 색상 매핑

| 카테고리 | 색상 | 이모지 |
|---------|------|--------|
| DEV | `--accent` (라임 그린) | 💻 |
| MAKER | `--accent-secondary` (시안) | 🔧 |
| BUSINESS | `warning` (옅은 빨강) | 📈 |

### 카드 구조

```html
<article class="post-card">
  <a href={`/blog/${post.slug}`}>
    <div class="post-category">{category}</div>
    <h3>{title}</h3>
    <p>{description}</p>
    <time>{formatDate(pubDate)}</time>
  </a>
</article>
```

---

## 7. Contact

### 위치
`src/components/Contact.astro`

### 책임
- 연락처 정보 표시
- CTA 버튼 2개 (강의 문의 / 프로젝트 문의)
- 외부 링크: 이메일, 웹사이트

### 사용 데이터
i18n 키: `contactBadge`, `contactTitle`, `contactDesc`, `contactLabel{1,2,3}`, `contactValue3`, `contactBtn`

### 레이아웃

```
┌─────────────────────────────────────┐
│  📞 연락처                          │
│                                      │
│  함께 일해요 🚀                      │
│  강의 의뢰, 프로젝트 협업, ...       │
│                                      │
│  ┌──────┐  ┌──────┐  ┌──────┐       │
│  │이메일│  │웹사  │  │응답  │       │
│  │      │  │이트  │  │시간  │       │
│  └──────┘  └──────┘  └──────┘       │
│                                      │
│  [🎓 강의 문의] [💼 프로젝트 문의]   │
└─────────────────────────────────────┘
```

### CTA 버튼 구분

```html
<a href="mailto:hello@idea-nomad.com?subject=강의 문의" class="cta-course">
  🎓 강의 문의
</a>
<a href="mailto:hello@idea-nomad.com?subject=프로젝트 문의" class="cta-project">
  💼 프로젝트 문의
</a>
```

---

## 8. Footer

### 위치
`src/components/Footer.astro`

### 책임
- 로고 + 브랜드 태그라인
- 사이트맵 (서비스 · 바로가기)
- 카피라이트 + 도메인 표시

### 사용 데이터
i18n 키: `footerTagline`, `footerRights`, `footerDomain`

### 레이아웃

```
┌─────────────────────────────────────────────────┐
│  💡 idea-NOMAD                                  │
│  코드를 쓰고, 가르치고, 만들어 냅니다.           │
│                                                  │
│  서비스          바로가기                        │
│  ──────         ────────                        │
│  소프트웨어 개발  포트폴리오                      │
│  IT 교육 · 강의  블로그                          │
│  메이커 · 하드웨어  강의 / 프로젝트 문의          │
│                                                  │
│  ─────────────────────────────────────          │
│  © 2026 idea-NOMAD. 모든 권리 보유.              │
│                  idea-nomad.com · Astro로 제작    │
└─────────────────────────────────────────────────┘
```

---

## 🔗 페이지 → 컴포넌트 매핑

| 페이지 | 사용 컴포넌트 |
|--------|--------------|
| `/` (메인) | BaseLayout + Header + Hero + Services + Portfolio + BlogPreview + Contact + Footer |
| `/blog/` | BaseLayout + Header + (블로그 목록 인라인) + Footer |
| `/blog/[slug]` | BaseLayout + Header + (포스트 내용) + Footer |
| `/logos` | BaseLayout + Header + (후보 카드) + Footer |
| `/logo-compare` | BaseLayout + Header + (비교 카드) + Footer |

---

## 🎨 컴포넌트 공통 패턴

### 1. i18n 사용

```astro
---
import { t } from '../i18n/ui';
const lang = 'ko'; // 또는 페이지/세션에서
---
<h2>{t[lang].servicesTitle}</h2>
```

### 2. 언어별 클래스 토글

```astro
<span class="lang-ko">한국어 텍스트</span>
<span class="lang-en">English text</span>
```

```javascript
// global script
function setLang(lang) {
  document.documentElement.className = `lang-${lang}`;
  localStorage.setItem('lang', lang);
}
```

### 3. 다크 모드 기본값

모든 컴포넌트는 다크 배경 + 라임 그린 액센트를 기본으로 설계.

### 4. 반응형 브레이크포인트

| 이름 | 너비 | 적용 |
|------|------|------|
| 모바일 | ≤ 768px | 햄버거 메뉴, 1열 그리드 |
| 태블릿 | 769–1024px | 2열 그리드 |
| 데스크탑 | ≥ 1025px | 3열 그리드, 풀 사이드바 |

---

## 📚 다음 문서

- [07-i18n.md](07-i18n.md) — 다국어 시스템 상세
- [08-deployment.md](08-deployment.md) — 배포 가이드
