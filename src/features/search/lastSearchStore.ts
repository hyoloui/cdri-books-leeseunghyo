// 마지막 검색 주소의 쿼리스트링("?q=..."). 찜 화면에서 "도서 검색" 탭을 누르면 이 주소로 돌아간다.
// 새로고침하면 사라져도 되는 값이라 persist 없이 메모리에만 둔다.
import { create } from 'zustand'

type LastSearchState = {
  search: string
  setSearch: (search: string) => void
}

export const useLastSearchStore = create<LastSearchState>()((set) => ({
  search: '',
  setSearch: (search) => set({ search }),
}))
