import { cn } from '../../utils/cn.js'

export function Card({ children, className, padding = true, ...props }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] bg-[var(--color-secondary)] text-[var(--color-primary)] shadow-[var(--shadow-card)]',
        padding && 'p-8',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export function CardTitle({ children, className }) {
  return (
    <h3
      className={cn(
        '[font-family:var(--font-display)] text-2xl font-normal tracking-[-0.02em] text-[var(--color-primary)]',
        className,
      )}
    >
      {children}
    </h3>
  )
}

export function CardDescription({ children, className }) {
  return (
    <p className={cn('mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]', className)}>
      {children}
    </p>
  )
}
