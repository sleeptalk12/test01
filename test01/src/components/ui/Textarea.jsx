import { cn } from '../../utils/cn.js'

export function Textarea({ className, rows = 4, ...props }) {
  return (
    <textarea
      rows={rows}
      className={cn(
        'w-full min-w-0 resize-y rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 py-3 text-sm text-[var(--color-text)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(26,26,26,0.08)] disabled:bg-[var(--color-surface)]',
        className,
      )}
      {...props}
    />
  )
}
