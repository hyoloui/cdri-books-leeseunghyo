// 새로고침하면 사라져도 되는 값이라 persist하지 않는다.
import { create } from 'zustand'

type LastSearchState = {
  search: string
  setSearch: (search: string) => void
}

export const useLastSearchStore = create<LastSearchState>()((set) => ({
  search: '',
  setSearch: (search) => set({ search }),
}))
