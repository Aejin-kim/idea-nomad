# 🚀 배포 가이드 (Deployment)

> idea-NOMAD 사이트를 idea-nomad.com 도메인에 배포하는 방법

---

## 📋 배포 옵션 비교

| 옵션 | 비용 | 난이도 | 커스텀 도메인 | HTTPS | 추천 |
|------|------|--------|--------------|-------|------|
| **Cloudflare Pages** | 무료 | ⭐ 쉬움 | ✅ 무료 | ✅ 자동 | ✅ **1순위** |
| **Netlify** | 무료 | ⭐ 쉬움 | ✅ 무료 | ✅ 자동 | ✅ 2순위 |
| **Vercel** | 무료 | ⭐ 쉬움 | ✅ 무료 | ✅ 자동 | ✅ Astro 최적 |
| **GitHub Pages** | 무료 | ⭐⭐ 보통 | ✅ 무료 (HTTPS 별도 설정) | ✅ 설정 필요 | ⏸️ 별도 DNS 필요 |

> **추천**: Cloudflare Pages 또는 Netlify
> 이유: idea-nomad.com 도메인을 Cloudflare Registrar에서 등록했다면 Cloudflare Pages가 가장 간단.

---

## 🌟 옵션 A: Cloudflare Pages (추천)

### 사전 준비

1. **Cloudflare 계정** 생성 — https://dash.cloudflare.com/sign-up
2. **도메인 등록** — idea-nomad.com (Cloudflare Registrar 또는 외부 registrar)
3. **GitHub 저장소** — `idea-nomad/idea-nomad.com` (이미 있다면 OK)

### 배포 단계

#### 1단계: GitHub에 코드 푸시

```bash
cd vibecraft-site
git init
git add .
git commit -m "Initial commit: idea-NOMAD website"
git branch -M main
git remote add origin https://github.com/idea-nomad/idea-nomad.com.git
git push -u origin main
```

#### 2단계: Cloudflare Pages 연결

1. Cloudflare 대시보드 → **Workers & Pages** → **Create application** → **Pages** → **Connect to Git**
2. 저장소 `idea-nomad/idea-nomad.com` 선택
3. **Build 설정**:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node version**: `20` (Environment variable: `NODE_VERSION=20`)
4. **Save and Deploy**

#### 3단계: 커스텀 도메인 연결

1. Pages 프로젝트 → **Custom domains** → **Set up a custom domain**
2. `idea-nomad.com` 입력 → **Continue**
3. Cloudflare가 자동으로 DNS 레코드 추가 (CNAME)
4. 1-2분 후 HTTPS 인증서 자동 발급

#### 4단계: www → apex 리디렉션

`www.idea-nomad.com`도 함께 사용하려면:

1. **Custom domains** → `www.idea-nomad.com` 추가
2. Cloudflare → **Rules** → **Redirect Rules** 추가:
   - URL: `www.idea-nomad.com/*`
   - Target: `https://idea-nomad.com/$1`
   - Status: `301`

### 배포 후 자동화

GitHub에 푸시하면 자동으로 빌드 + 배포됩니다 (1-2분).

```bash
git add .
git commit -m "Add new blog post"
git push
# → Cloudflare Pages가 자동으로 빌드 및 배포
```

---

## 🌐 옵션 B: Netlify

### 사전 준비
- Netlify 계정 (GitHub 로그인)
- GitHub 저장소

### 배포 단계

1. **Netlify 대시보드** → **Add new site** → **Import an existing project**
2. **GitHub 연결** → 저장소 선택
3. **Build 설정**:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Environment variables**: `NODE_VERSION=20`
4. **Deploy site**

### 커스텀 도메인

1. **Domain settings** → **Add custom domain** → `idea-nomad.com`
2. DNS 설정 안내 따라 진행 (CNAME 또는 A 레코드)

---

## ⚡ 옵션 C: Vercel

Astro와 가장 잘 통합됨. 단계는 Cloudflare Pages와 유사.

```bash
# Vercel CLI로 한 줄 배포
npm i -g vercel
vercel
# → 로그인 → 설정 자동 감지 → 배포
```

---

## 📜 옵션 D: GitHub Pages (별도 DNS 필요)

### 장점
- 무료
- GitHub Actions로 자동 빌드

### 단점
- 커스텀 도메인 HTTPS가 번거로움 (Cloudflare 프록시 필요)

### .github/workflows/deploy.yml

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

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
      - uses: actions/upload-pages-artifact@v2
        with:
          path: ./dist
      - id: deployment
      - uses: actions/deploy-pages@v3
```

### DNS 설정 (Cloudflare Registrar 사용 시)

Cloudflare DNS에서:
- `A` 레코드: `@` → GitHub Pages IP (4개)
- `CNAME`: `www` → `your-username.github.io`

---

## 🔒 HTTPS / SSL

| 옵션 | SSL 발급 |
|------|---------|
| **Cloudflare Pages** | ✅ 자동 (Let's Encrypt) |
| **Netlify** | ✅ 자동 |
| **Vercel** | ✅ 자동 |
| **GitHub Pages** | ⚠️ GitHub에서 발급 후 별도 설정 |

---

## 📊 배포 후 모니터링

### Cloudflare Analytics (무료)

- **Web Analytics**: 페이지 뷰, 로컬/국가별 트래픽
- **DNS Analytics**: DNS 쿼리 통계
- **Security**: 봇·공격 차단 통계

### 권장 추가 도구

| 도구 | 용도 | 비용 |
|------|------|------|
| **Cloudflare Analytics** | 트래픽 | 무료 |
| **Google Search Console** | SEO 모니터링 | 무료 |
| **Plausible / Umami** | 프라이버시 친화 분석 | 무료/저가 |
| **Sentry** | 에러 모니터링 | 무료 티어 |

---

## 🚨 배포 전 체크리스트

### 코드 품질
- [x] `npm run build` 성공
- [x] 모든 페이지 200 OK
- [x] 한글 깨짐 없음
- [x] OG 이미지 정상
- [x] Favicon 모든 사이즈 적용

### SEO
- [x] 각 페이지별 `<title>`, `<meta description>` 설정
- [x] `og:image`, `og:url` 절대 URL
- [x] `robots.txt`, `sitemap.xml` (Astro 통합 또는 직접 추가)
- [x] `canonical` URL

### 성능
- [x] Lighthouse 90+ 점수 (정적 사이트라 기본 점수 높음)
- [x] 이미지 lazy loading
- [x] CSS/JS 최소화

### 보안
- [x] HTTPS 강제 (배포 플랫폼이 자동 처리)
- [x] `Content-Security-Policy` (선택)
- [x] 의존성 취약점 점검 (`npm audit`)

---

## 🔧 트러블슈팅

### 빌드 실패 시

```bash
# 1. 로컬에서 빌드 확인
npm run build

# 2. 캐시 삭제 후 재시도
rm -rf node_modules dist .astro
npm install
npm run build

# 3. Node 버전 확인 (반드시 20.x)
node --version
```

### 한글 깨짐 시

1. `src/i18n/ui.ts`가 UTF-8로 저장되었는지 확인
2. 빌드 결과의 HTML에 `<meta charset="UTF-8">` 있는지 확인
3. CDN/배포 플랫폼의 캐시 무효화 (Cloudflare: **Caching** → **Purge cache**)

### 환경 변수 설정

Astro에서 `import.meta.env.PUBLIC_*`로 접근:

```bash
# Cloudflare Pages Environment Variables
PUBLIC_SITE_URL=https://idea-nomad.com
```

---

## 📅 배포 일정 예시

| 단계 | 예상 시간 |
|------|----------|
| GitHub 푸시 | 5분 |
| Cloudflare Pages 연결 | 10분 |
| 첫 배포 완료 | 2-5분 (빌드 시간) |
| 커스텀 도메인 연결 | 1-2분 |
| HTTPS 인증서 발급 | 1-5분 |
| **전체** | **~30분** |

---

## 📚 다음 문서

- [README.md](README.md) — 문서 인덱스 (← 돌아가기)
