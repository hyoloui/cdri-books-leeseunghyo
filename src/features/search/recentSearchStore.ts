// 최근 검색어 저장소. persist로 localStorage에 저장해 브라우저를 다시 열어도 남는다.
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { addKeyword, removeKeyword } from './recentKeywords'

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
    // 저장 형식을 바꿀 때 version을 올려 옛 데이터를 구분한다.
    { name: 'cdri-recent-searches', version: 1 },
  ),
)
