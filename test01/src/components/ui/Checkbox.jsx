import { cn } from '../../utils/cn.js'

export function Checkbox({ className, id, ...props }) {
  return (
    <input
      id={id}
      type="checkbox"
      className={cn(
        'size-[18px] shrink-0 cursor-pointer rounded-[var(--radius-sm)] border border-[var(--color-border)] text-[var(--color-primary)] accent-[var(--color-accent)] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      {...props}
    />
  )
}
