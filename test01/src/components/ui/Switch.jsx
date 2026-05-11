import { cn } from '../../utils/cn.js'

export function Switch({ className, checked, onChange, id, disabled, ...props }) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={cn(
        'relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border border-transparent transition-[background-color] duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50',
        checked ? 'bg-[var(--color-accent)]' : 'bg-[var(--color-border)]',
        className,
      )}
      {...props}
    >
      <span
        className={cn(
          'pointer-events-none absolute top-0.5 size-6 rounded-full bg-white shadow-[var(--shadow-subtle)] transition-transform [transition-duration:400ms] [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]',
          checked ? 'translate-x-[22px]' : 'translate-x-0.5',
        )}
      />
    </button>
  )
}
