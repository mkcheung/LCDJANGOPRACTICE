import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ThreeSumPage from './pages/ThreeSumPage'
import TwoSumPage from './pages/TwoSumPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="two-sum" element={<TwoSumPage />} />
        <Route path="three-sum" element={<ThreeSumPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
