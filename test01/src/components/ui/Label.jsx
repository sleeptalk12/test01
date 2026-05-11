import { cn } from '../../lib/cn.js'

export function Label({ children, className, htmlFor, ...props }) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        'block text-[13px] font-medium tracking-[-0.01em] text-[var(--color-text)]',
        className,
      )}
      {...props}
    >
      {children}
    </label>
  )
}
