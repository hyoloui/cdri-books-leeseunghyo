import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { Book } from '@/api/books'
import { rehydrateOnOtherTabChange, safeLocalStorage } from '@/lib/persist'
import { toggleWish, toWishlist } from './wishlist'

type WishlistState = {
  // 찜한 시점의 책 정보를 그대로 담아, 검색 결과가 없어도 찜 화면을 그릴 수 있다. 최근에 찜한 책이 앞이다.
  books: Book[]
  toggle: (book: Book) => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set) => ({
      books: [],
      toggle: (book) => set((state) => ({ books: toggleWish(state.books, book) })),
    }),
    {
      // 저장 형식을 바꾸면 version을 올려 예전 데이터와 구분한다.
      name: 'cdri-wishlist',
      version: 1,
      storage: createJSONStorage(() => safeLocalStorage),
      merge: (persisted, current) => ({
        ...current,
        books: toWishlist((persisted as { books?: unknown } | undefined)?.books),
      }),
    },
  ),
)

rehydrateOnOtherTabChange(useWishlistStore)
