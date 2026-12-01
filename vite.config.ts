import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // tsconfig의 paths(@/ → src/)를 그대로 읽어 별칭을 한 곳에서만 관리한다. Vitest도 이 설정을 쓴다.
  resolve: { tsconfigPaths: true },
})
