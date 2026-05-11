import { cn } from '../../utils/cn.js'

export function Divider({ className, label, vertical }) {
  if (vertical) {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cn('inline-block w-px self-stretch bg-[var(--color-border)]', className)}
      />
    )
  }
  if (label) {
    return (
      <div className={cn('flex items-center gap-4 py-2', className)}>
        <span className="h-px flex-1 bg-[var(--color-border)]" />
        <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
          {label}
        </span>
        <span className="h-px flex-1 bg-[var(--color-border)]" />
      </div>
    )
  }
  return <hr className={cn('m-0 border-0 border-t border-[var(--color-border)]', className)} />
}
