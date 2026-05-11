import { cn } from '../../utils/cn.js'

export function Input({ className, type = 'text', ...props }) {
  return (
    <input
      type={type}
      className={cn(
        'h-12 w-full min-w-0 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 text-sm text-[var(--color-text)] outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(26,26,26,0.08)] disabled:bg-[var(--color-surface)] disabled:opacity-70',
        className,
      )}
      {...props}
    />
  )
}
