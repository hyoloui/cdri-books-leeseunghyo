import { NuqsAdapter } from 'nuqs/adapters/react-router/v8'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Layout from './pages/Layout'
import SearchPage from './pages/SearchPage'
import WishlistPage from './pages/WishlistPage'

export default function App() {
  return (
    <BrowserRouter>
      {/* nuqs 어댑터는 라우터 훅을 쓰므로 라우터 안에 둔다. */}
      <NuqsAdapter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<SearchPage />} />
            <Route path="wishlist" element={<WishlistPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </NuqsAdapter>
    </BrowserRouter>
  )
}
