import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages 사용자 저장소 배포: https://Aejin-kim.github.io/idea-nomad
  // idea-nomad.com 커스텀 도메인 연결 시 이 값을 '/'로 되돌리고,
  // GitHub 저장소 Settings → Pages → Custom domain에 idea-nomad.com을 입력하세요.
  base: '/idea-nomad',
  site: 'https://Aejin-kim.github.io/idea-nomad',
  build: {
    // 블로그 포스트 등 콘텐츠를 URL 친화적으로 처리
    format: 'directory',
  },
});