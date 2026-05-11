import { cn } from '../../utils/cn.js'

const variants = {
  primary:
    'bg-[var(--color-primary)] text-white hover:bg-[#252525] active:scale-[0.98]',
  secondary:
    'bg-[var(--color-secondary)] text-[var(--color-primary)] border border-[var(--color-border)] hover:bg-[#ebe8e0]',
  accent:
    'bg-[var(--color-accent)] text-[var(--color-primary)] hover:brightness-95 active:scale-[0.98]',
  outline:
    'border border-[var(--color-primary)] bg-transparent text-[var(--color-primary)] hover:bg-[rgba(26,26,26,0.06)]',
  ghost:
    'bg-transparent text-[var(--color-primary)] hover:bg-[rgba(26,26,26,0.06)]',
}

const sizes = {
  sm: 'h-10 px-4 text-[13px]',
  md: 'h-12 px-6 text-sm',
  lg: 'h-14 px-8 text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex cursor-pointer items-center justify-center rounded-full font-medium transition-[transform,opacity,background-color,color] duration-300 ease-out disabled:pointer-events-none disabled:opacity-45',
        variants[variant] ?? variants.primary,
        sizes[size] ?? sizes.md,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
