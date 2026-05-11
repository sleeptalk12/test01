import { cn } from '../../utils/cn.js'

export function Footer({ children, className }) {
  return (
    <footer
      className={cn(
        'bg-[var(--color-primary)] px-8 py-16 text-[13px] font-normal leading-relaxed text-[var(--color-secondary)]',
        className,
      )}
    >
      {children}
    </footer>
  )
}

export function FooterGrid({ children, className }) {
  return (
    <div
      className={cn(
        'grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function FooterCol({ title, children, className }) {
  return (
    <div className={className}>
      {title && (
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-[rgba(245,243,238,0.55)]">
          {title}
        </p>
      )}
      <div className="flex flex-col gap-2 text-[rgba(245,243,238,0.9)]">{children}</div>
    </div>
  )
}
