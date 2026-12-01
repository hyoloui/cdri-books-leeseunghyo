import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { rehydrateOnOtherTabChange, safeLocalStorage } from '../../lib/persist'
import { addKeyword, removeKeyword, toKeywords } from './recentKeywords'

type RecentSearchState = {
  keywords: string[]
  add: (keyword: string) => void
  remove: (keyword: string) => void
}

export const useRecentSearchStore = create<RecentSearchState>()(
  persist(
    (set) => ({
      keywords: [],
      add: (keyword) => set((state) => ({ keywords: addKeyword(state.keywords, keyword) })),
      remove: (keyword) => set((state) => ({ keywords: removeKeyword(state.keywords, keyword) })),
    }),
    {
      // 저장 형식을 바꾸면 version을 올려 예전 데이터와 구분한다.
      name: 'cdri-recent-searches',
      version: 1,
      storage: createJSONStorage(() => safeLocalStorage),
      merge: (persisted, current) => ({
        ...current,
        keywords: toKeywords((persisted as { keywords?: unknown } | undefined)?.keywords),
      }),
    },
  ),
)

rehydrateOnOtherTabChange(useRecentSearchStore)
