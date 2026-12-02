import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// 페이지 가이드(public/page-guide)는 개발 서버에서만 보는 문서라, 배포 빌드 결과물에서 지워 외부에서 열 수 없게 한다.
function excludePageGuide(): Plugin {
  let outDir = ''
  return {
    name: 'exclude-page-guide',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    closeBundle() {
      rmSync(resolve(outDir, 'page-guide'), { recursive: true, force: true })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), excludePageGuide()],
  // tsconfig의 paths(@/ → src/)를 그대로 읽어 별칭을 한 곳에서만 관리한다. Vitest도 이 설정을 쓴다.
  resolve: { tsconfigPaths: true },
})
