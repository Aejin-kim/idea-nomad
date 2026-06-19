import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // idea-nomad.com 도메인에 배포할 경우 base는 '/'로 둡니다.
  // GitHub Pages 사용자 저장소(예: username.github.io/idea-nomad)에 배포할 경우
  // base: '/idea-nomad/' 로 변경하세요.
  base: '/',
  site: 'https://idea-nomad.com',
  build: {
    // 블로그 포스트 등 콘텐츠를 URL 친화적으로 처리
    format: 'directory',
  },
});