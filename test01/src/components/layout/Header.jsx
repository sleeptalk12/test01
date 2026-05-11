import { Link, useLocation } from 'react-router-dom'
import { Button, Container, Navbar } from '../ui/index.js'
import { cn } from '../../utils/cn.js'

function NavItem({ to, children }) {
  const { pathname } = useLocation()
  const active = pathname === to
  return (
    <Link
      to={to}
      className={cn(
        'relative text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-text-muted)]',
        active &&
          'after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-[var(--color-accent)]',
      )}
    >
      {children}
    </Link>
  )
}

export default function Header() {
  const { pathname, hash } = useLocation()
  const startActive = pathname === '/' && hash === '#start'

  return (
    <Navbar>
      <Container className="flex w-full max-w-none items-center justify-between gap-4">
        <Link to="/" className="[font-family:var(--font-display)] text-lg font-medium tracking-[-0.02em] text-[var(--color-primary)]">
          루프
        </Link>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
          <NavItem to="/member">소모임</NavItem>
          <NavItem to="/tour">루틴</NavItem>
          <Link
            to="/#start"
            className={cn(
              'relative text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-text-muted)]',
              startActive &&
                'after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-[var(--color-accent)]',
            )}
          >
            시작하기
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/guide"
            className="hidden text-[13px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] sm:inline"
          >
            UI 가이드
          </Link>
          <Button size="sm" variant="primary" className="max-sm:px-4">
            앱 받기
          </Button>
        </div>
      </Container>
    </Navbar>
  )
}
