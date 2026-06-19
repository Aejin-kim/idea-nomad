# 💡 idea-NOMAD · 개발자 · IT 강의 · 메이커

> **idea** + **nomad** (유목민) — "아이디어의 유목민"
> 코드를 쓰고, 가르치고, 만들어 냅니다.

**소프트웨어 개발, IT 교육·강의, 메이커 활동** — 3가지 일을 함께 합니다.
다크 테마, 한국어 우선(영어 보조), 블로그 통합이 포함된 정적 사이트 템플릿입니다.
Astro 기반, GitHub Pages 또는 `idea-nomad.com` 도메인에 무료 배포 가능합니다.

🌐 **Domain**: [idea-nomad.com](https://idea-nomad.com)
📧 **Contact**: hello@idea-nomad.com

---

## 🚀 빠른 시작

```bash
# 의존성 설치
npm install

# 개발 서버 실행 (http://localhost:4321)
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기 (http://localhost:4321)
npm run preview
```

---

## 📁 프로젝트 구조

```
vibecraft-site/
├── public/
│   └── favicon.svg              # 파비콘
├── src/
│   ├── components/
│   │   ├── Header.astro         # 헤더 + 네비게이션 + 언어 토글
│   │   ├── Hero.astro            # 메인 히어로 섹션
│   │   ├── Services.astro        # 서비스 카드 (3개)
│   │   ├── Portfolio.astro       # 포트폴리오 카드
│   │   ├── BlogPreview.astro     # 블로그 미리보기 (최신 3개)
│   │   ├── Contact.astro         # 연락처 섹션
│   │   └── Footer.astro          # 푸터
│   ├── content/
│   │   ├── config.ts             # 블로그 콘텐츠 컬렉션 스키마
│   │   └── blog/                 # 블로그 마크다운 포스트
│   │       ├── what-is-vibe-coding.md
│   │       ├── raspberry-pi-kiosk-guide.md
│   │       └── solo-enterprise-journal.md
│   ├── i18n/
│   │   └── ui.ts                 # 한국어/영어 번역 문자열
│   ├── layouts/
│   │   └── BaseLayout.astro      # HTML 레이아웃 + 언어 토글 로직
│   ├── pages/
│   │   ├── index.astro            # 메인 페이지
│   │   └── blog/
│   │       ├── index.astro       # 블로그 목록
│   │       └── [...slug].astro    # 블로그 포스트 상세
│   └── styles/
│       └── global.css            # 글로벌 스타일 (다크 테마, CSS 변수)
├── astro.config.mjs              # Astro 설정
├── package.json
└── tsconfig.json
```

---

## ✨ 주요 기능

| 기능 | 설명 |
|------|------|
| 🌐 한/영 이중 언어 | 버튼 클릭으로 즉시 언어 전환 (localStorage 저장) |
| 📝 블로그 시스템 | 마크다운으로 포스트 작성, 자동 라우팅 |
| 🎨 다크 테마 | 네온 그린/시안 액센트, 메이커 감성 |
| 📱 반응형 디자인 | 모바일/태블릿/데스크톱 대응 |
| ⚡ 정적 사이트 | 매우 빠른 로딩, SEO 최적화 |
| 🆓 무료 배포 | GitHub Pages 또는 Cloudflare Pages |

---

## ✏️ 커스터마이징

### 회사명 변경
`src/components/Header.astro`, `Footer.astro` 등에서
`idea-NOMAD`를 원하는 이름으로 변경하세요.
(로고 마크 ⚡→💡, 이메일 hello@idea-nomad.com, 도메인 idea-nomad.com 모두 함께 교체)

### 연락처 변경
`src/components/Contact.astro`에서:
- 이메일 `hello@idea-nomad.com`
- 웹사이트 `https://idea-nomad.com`

### 색상 변경
`src/styles/global.css` 상단의 CSS 변수 수정:
```css
:root {
  --accent: #00f5a0;       /* 메인 액센트 (네온 그린) */
  --accent-secondary: #00d4ff; /* 보조 액센트 (시안) */
  --bg-primary: #0a0e1a;   /* 배경색 */
}
```

### 블로그 포스트 추가
`src/content/blog/`에 새 `.md` 파일 추가:
```markdown
---
titleKo: "한국어 제목"
titleEn: "English Title"
descriptionKo: "한국어 설명"
descriptionEn: "English description"
category: "dev"  # dev | maker | business
date: 2025-03-01
tags: ["tag1", "tag2"]
---

여기에 마크다운 내용을 작성하세요.
```

### 텍스트 수정
`src/i18n/ui.ts`에서 모든 한국어/영어 문자열을 관리합니다.
개별 컴포넌트의 `<span class="lang-ko">` / `<span class="lang-en">`를 직접 수정해도 됩니다.

---

## 🌍 GitHub Pages 배포

### 1. GitHub 저장소 생성
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Aejin-kim/idea-nomad.git
git push -u origin main
```

### 2. base 경로 설정
이미 `astro.config.mjs`에 다음이 설정되어 있습니다:
```javascript
export default defineConfig({
  base: '/idea-nomad',                  // 저장소 이름
  site: 'https://Aejin-kim.github.io/idea-nomad',
});
```

### 3. GitHub Actions 워크플로 생성
이미 `.github/workflows/deploy.yml`이 준비되어 있습니다.
`.github/workflows/deploy.yml` 파일 생성:
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
    steps:
      - uses: actions/deploy-pages@v4
```

### 4. 저장소 설정
- GitHub 저장소 → **Settings** → **Pages**
- **Source**: GitHub Actions 선택

push할 때마다 자동으로 빌드 & 배포됩니다.

---

## 🔗 커스텀 도메인 연결 (선택)

GitHub Pages 설정에서 Custom domain 입력 후,
DNS에 CNAME 레코드 추가:
```
TYPE   NAME  VALUE
CNAME  @     USERNAME.github.io
CNAME  www   USERNAME.github.io
```

`astro.config.mjs`의 `site`와 `base`도 도메인에 맞게 수정하세요.

---

## 📜 라이선스

MIT License — 자유롭게 수정 및 사용 가능합니다.
