import { Routes, Route } from 'react-router-dom'
import MainLayout from '../components/layout/MainLayout.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'
import GuidePage from '../pages/GuidePage.jsx'
import MemberPage from '../pages/member/MemberPage.jsx'
import TourPage from '../pages/tour/TourPage.jsx'
import ReviewPage from '../pages/review/ReviewPage.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/guide" element={<GuidePage />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/member" element={<MemberPage />} />
        <Route path="/tour" element={<TourPage />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
