import { cn } from '../../utils/cn.js'

export function Skeleton({ className, rounded = 'md' }) {
  const r = {
    sm: 'rounded-[var(--radius-sm)]',
    md: 'rounded-[var(--radius-md)]',
    lg: 'rounded-[var(--radius-lg)]',
    full: 'rounded-full',
  }
  return (
    <span
      className={cn(
        'block animate-pulse bg-[var(--color-border)]',
        r[rounded] ?? r.md,
        className,
      )}
      aria-hidden
    />
  )
}
