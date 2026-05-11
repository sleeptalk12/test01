import { cn } from '../../utils/cn.js'

export function Navbar({ children, className }) {
  return (
    <header
      className={cn(
        'fixed left-0 right-0 top-0 z-40 flex h-[72px] items-center border-b border-transparent bg-[rgba(255,255,255,0.85)] px-6 text-sm text-[var(--color-primary)] backdrop-blur-md transition-[border-color,background-color] duration-300',
        className,
      )}
    >
      {children}
    </header>
  )
}

export function NavBrand({ children, className }) {
  return (
    <div
      className={cn(
        '[font-family:var(--font-display)] text-lg font-medium tracking-[-0.02em]',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function NavLinks({ children, className }) {
  return (
    <nav className={cn('ml-auto flex items-center gap-10', className)}>
      {children}
    </nav>
  )
}

export function NavLink({ children, href = '#', active, className, ...props }) {
  return (
    <a
      href={href}
      className={cn(
        'relative text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-text-muted)]',
        active && 'after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:bg-[var(--color-accent)]',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
