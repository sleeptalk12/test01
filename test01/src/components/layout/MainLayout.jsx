import { Outlet } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

export default function MainLayout() {
  return (
    <div className="flex min-h-svh flex-col bg-white text-[var(--color-text)]">
      <Header />
      <Outlet />
      <Footer />
    </div>
  )
}
