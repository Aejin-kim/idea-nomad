# 📚 idea-NOMAD 문서 인덱스

> **idea-NOMAD 홈페이지의 모든 것을 담은 문서**
> 회사 소개부터 철학, 기술 아키텍처, 배포 가이드까지 8개 문서로 정리.

---

## 🎯 문서 목적

이 문서 모음은 다음 두 가지 목적을 가집니다:

1. **운영 노트** — 사이트가 표현하는 회사 소개, 브랜드, 서비스, 콘텐츠의 단일 진실 공급원(SSOT)
2. **기술 핸드오버** — 새로운 개발자·디자이너가 합류했을 때 빠르게 전체 구조를 파악

---

## 📖 문서 목록

### 📘 회사 / 콘텐츠

| # | 문서 | 내용 |
|---|------|------|
| 01 | [📖 회사 소개 (Overview)](./01-overview.md) | 한 줄 소개 · 미션 · 타겟 · 핵심 메시지 · 브랜드 자산 |
| 02 | [🎨 브랜드 시스템 (Brand)](./02-brand.md) | 로고 (5개 후보 → No. 02) · 컬러 · 타이포 · 톤앤매너 |
| 03 | [🛠️ 서비스 (Services)](./03-services.md) | 3가지 핵심 서비스 · 시너지 · 비즈니스 모델 |
| 04 | [📝 콘텐츠 (Content)](./04-content.md) | 블로그 3개 · 포트폴리오 3개 · 연락처 · 푸터 |

### 📗 기술

| # | 문서 | 내용 |
|---|------|------|
| 05 | [🏗️ 기술 아키텍처 (Tech Architecture)](./05-tech-architecture.md) | Astro · TypeScript · CSS 변수 · 콘텐츠 컬렉션 |
| 06 | [🧩 컴포넌트 구조 (Components)](./06-components.md) | 8개 컴포넌트 인벤토리 · 책임 · Props · 패턴 |
| 07 | [🌍 다국어 시스템 (i18n)](./07-i18n.md) | 한/영 토글 · CSS 클래스 방식 · 60개 번역 키 |
| 08 | [🚀 배포 가이드 (Deployment)](./08-deployment.md) | Cloudflare Pages · Netlify · Vercel · GitHub Pages |

---

## 🗺️ 빠른 시작 가이드

### "회사 전체를 5분 안에 이해하고 싶어요"

1. **[01-overview.md](./01-overview.md)** — 회사 소개 한 페이지
2. **[03-services.md](./03-services.md)** — 어떤 일을 하는지
3. **[02-brand.md](./02-brand.md)** — 어떻게 보이는지

### "개발자로서 코드를 만지고 싶어요"

1. **[05-tech-architecture.md](./05-tech-architecture.md)** — 전체 구조 파악
2. **[06-components.md](./06-components.md)** — 컴포넌트 책임
3. **[07-i18n.md](./07-i18n.md)** — 다국어 추가 방법

### "블로그 포스트를 새로 쓰고 싶어요"

1. **[04-content.md](./04-content.md)** — 기존 콘텐츠 톤 참고
2. `src/content/blog/` 에 마크다운 파일 생성 (frontmatter는 `src/content/config.ts` 참고)
3. `npm run dev` → 자동 반영

### "배포하고 싶어요"

1. **[08-deployment.md](./08-deployment.md)** — Cloudflare Pages 추천
2. GitHub 푸시 → 자동 빌드/배포

---

## 🏷️ 사이트 핵심 정보

| 항목 | 값 |
|------|-----|
| **회사명** | idea-NOMAD (idea-nomad) |
| **도메인** | idea-nomad.com |
| **이메일** | hello@idea-nomad.com |
| **슬로건 (한)** | 코드를 쓰고, 가르치고, 만들어 냅니다 |
| **슬로건 (영)** | We build, we teach, and we make. |
| **태그라인** | "A Nomad of Ideas" |
| **로고 마크** | 💡 iN 모노그램 (라임 그린 원 + 솔리드 i + 솔리드 N) |
| **메인 컬러** | `#aaff00` (라임 그린) |
| **배경** | `#0a0e1a` (다크 네이비) |
| **3대 서비스** | 개발자 · IT 강의 · 메이커 |
| **타겟 시장** | 🇰🇷 한국 (1순위) + 글로벌 (2순위) |

---

## 🆕 최근 주요 변경 사항

### 브랜드
- ✅ 이름 진화: VibeCraft Labs → Persuit → **idea-nomad** (현재)
- ✅ 로고: iN 모노그램 확정 (5개 후보 중 No. 02)
- ✅ 메인 컬러: 네온 그린 → **라임 그린 #aaff00** (원본 톤)
- ✅ "i"와 "N" **독립된 솔리드 도형** (이전 stroke-only에서 변경)

### 콘텐츠
- ✅ "1인 기업" 표현 완전 제거 (사용자가 강소기업이지만 1인은 아니라고 명시)
- ✅ "가르친 것들" → "가르치는 것들" (현재형)
- ✅ "반응형 웹사이트 구축" → "중소기업/소상공인 웹사이트 구축"
- ✅ "Python 강의" → "바이브 코딩 강의"
- ✅ "1인 기업 운영 일기" 블로그 → "비전공자 Python 강의 후기"
- ✅ 이미지: 한국인/동양인 위주, 한글 깨짐 방지

### 기술
- ✅ Astro 4.16.19 SSG
- ✅ TypeScript strict 모드
- ✅ Content Collections (zod 스키마)
- ✅ CSS 변수 기반 디자인 토큰
- ✅ 한/영 이중 언어 (CSS 클래스 토글)
- ✅ 7개 페이지, 4.3MB 자산

---

## 📂 프로젝트 트리 (요약)

```
vibecraft-site/
├── docs/                          ← 📚 이 문서들
├── public/
│   ├── favicon.svg, favicon-180.svg
│   └── images/ (logo*, og-image, hero, service×3, portfolio×3, logos×5)
├── src/
│   ├── components/ (8개 .astro)
│   ├── content/blog/ (3개 마크다운)
│   ├── i18n/ui.ts (한/영 번역)
│   ├── layouts/BaseLayout.astro
│   ├── pages/ (7개 페이지)
│   └── styles/global.css
├── astro.config.mjs
├── package.json
└── README.md
```

---

## 📊 사이트 통계

| 항목 | 수 |
|------|-----|
| 페이지 | 7개 (메인, 블로그 목록, 블로그 3개, 로고 후보, 로고 비교) |
| 컴포넌트 | 8개 |
| 번역 키 | ~60개 × 2 언어 |
| 이미지 | 12+장 (히어로·서비스·포트폴리오·로고 시안·OG) |
| 블로그 포스트 | 3개 |
| SVG 파일 | 7개 (로고·파비콘·OG) |
| 문서 | **이 폴더의 8개 .md 파일** |

---

## 🔗 유용한 링크

- **로컬 개발 서버**: `npm run dev` → http://localhost:4321
- **프로덕션 빌드**: `npm run build` → `./dist/`
- **빌드 미리보기**: `npm run preview`
- **GitHub 저장소**: (배포 후 URL 추가)
- **운영 사이트**: https://idea-nomad.com (배포 후)

---

## 🤝 기여 가이드

### 새 블로그 포스트

```bash
# 1. 파일 생성
touch src/content/blog/new-post.md

# 2. frontmatter 작성 (스키마는 src/content/config.ts 참고)
cat > src/content/blog/new-post.md << 'EOF'
---
title: "새 글 제목"
titleEn: "New Post Title"
description: "한 줄 설명"
descriptionEn: "One-line description"
pubDate: 2026-06-20
category: "DEV"  # DEV | MAKER | BUSINESS
tags: ["tag1", "tag2"]
featured: false
---

# 본문 시작

마크다운으로 작성...
EOF

# 3. 자동 반영 확인
npm run dev
```

### 새 포트폴리오

`src/i18n/ui.ts`의 `portfolio{4,...}Title/Desc/Tag` 키 추가 후 `Portfolio.astro`에서 카드 추가.

### 새 이미지

`public/images/` 에 복사 후 컴포넌트에서 `<img src="/images/파일명">` 사용.

---

## 📜 라이선스

© 2026 idea-NOMAD. 모든 권리 보유.

---

> **문서 마지막 업데이트**: 2026-06-19
> **유지보수자**: idea-nomad 팀
> **문의**: hello@idea-nomad.com
