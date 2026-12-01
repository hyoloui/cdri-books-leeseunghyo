type PersistedStore = {
  persist: { getOptions: () => { name?: string }; rehydrate: () => unknown }
}

// persist는 처음 한 번만 읽으므로, 다른 탭이 바꾼 값을 다시 읽지 않으면 이 탭의 예전 값으로 덮어쓴다.
export function rehydrateOnOtherTabChange(store: PersistedStore) {
  window.addEventListener('storage', (event) => {
    if (event.key === store.persist.getOptions().name) store.persist.rehydrate()
  })
}
