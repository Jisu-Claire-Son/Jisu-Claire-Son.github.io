import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Jisu-Claire-Son.github.io 저장소는 루트 주소로 열리므로 base는 '/'
export default defineConfig({
  plugins: [react()],
  base: '/',
});
