import { cn } from '../../utils/cn.js'

export function Sidebar({ children, className }) {
  return (
    <aside
      className={cn(
        'flex w-56 shrink-0 flex-col gap-1 border-r border-[var(--color-border)] bg-[var(--color-surface)] p-3',
        className,
      )}
    >
      {children}
    </aside>
  )
}

export function SidebarSection({ title, children, className }) {
  return (
    <div className={cn('py-2', className)}>
      {title && (
        <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-0.5">{children}</div>
    </div>
  )
}

export function SidebarLink({ children, active, className, href = '#', ...props }) {
  return (
    <a
      href={href}
      className={cn(
        'rounded-[var(--radius-md)] px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:bg-white hover:shadow-[var(--shadow-subtle)]',
        active && 'bg-white font-medium text-[var(--color-primary)] shadow-[var(--shadow-subtle)]',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  )
}
