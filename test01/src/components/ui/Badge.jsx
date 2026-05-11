import { cn } from '../../utils/cn.js'

const styles = {
  default: 'bg-[var(--color-secondary)] text-[var(--color-primary)] border border-[var(--color-border)]',
  accent: 'bg-[var(--color-accent)] text-[var(--color-primary)] border border-transparent',
  outline: 'bg-transparent text-[var(--color-primary)] border border-[var(--color-border)]',
  muted: 'bg-[rgba(26,26,26,0.08)] text-[var(--color-text)]',
}

export function Badge({ children, variant = 'default', className, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.08em]',
        styles[variant] ?? styles.default,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
