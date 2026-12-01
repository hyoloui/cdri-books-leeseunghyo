/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_KAKAO_REST_API_KEY?: string
}

// 선언하지 않은 환경변수 이름을 쓰면 타입 오류가 나도록 한다.
interface ViteTypeOptions {
  strictImportMetaEnv: unknown
}
