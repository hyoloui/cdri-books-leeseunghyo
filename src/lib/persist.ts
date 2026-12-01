import type { StateStorage } from 'zustand/middleware'

// 용량 초과나 저장 차단으로 쓰기가 실패해도 검색 같은 화면 동작은 끊기지 않게 한다.
export const safeLocalStorage: StateStorage = {
  getItem: (name) => localStorage.getItem(name),
  setItem: (name, value) => {
    try {
      localStorage.setItem(name, value)
    } catch {
      // 저장하지 못하면 이번 실행 동안 메모리에만 남는다.
    }
  },
  removeItem: (name) => localStorage.removeItem(name),
}

type PersistedStore = {
  persist: { getOptions: () => { name?: string }; rehydrate: () => unknown }
}

// persist는 처음 한 번만 읽으므로, 다른 탭이 바꾼 값을 다시 읽지 않으면 이 탭의 예전 값으로 덮어쓴다.
export function rehydrateOnOtherTabChange(store: PersistedStore) {
  window.addEventListener('storage', (event) => {
    if (event.key === store.persist.getOptions().name) store.persist.rehydrate()
  })
}
