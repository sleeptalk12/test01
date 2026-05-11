import { cn } from '../../utils/cn.js'

export function Select({ children, className, ...props }) {
  return (
    <div className="relative inline-block w-full">
      <select
        className={cn(
          'h-12 w-full min-w-0 cursor-pointer appearance-none rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-4 pr-10 text-sm text-[var(--color-text)] outline-none transition-[border-color,box-shadow] duration-200 focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[rgba(26,26,26,0.08)] disabled:bg-[var(--color-surface)]',
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </div>
  )
}
