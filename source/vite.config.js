import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// 저장소 루트(사용자 사이트)에 빌드 결과를 바로 넣는다.
// GitHub Pages가 main 브랜치 루트를 그대로 보여 주기 때문.
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: { outDir: '..', emptyOutDir: false, assetsDir: 'assets' },
});
