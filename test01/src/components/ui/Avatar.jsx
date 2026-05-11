import { cn } from '../../utils/cn.js'

function initials(name) {
  if (!name) return '?'
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

export function Avatar({ src, alt = '', name, size = 'md', className }) {
  const sizes = {
    sm: 'size-9 text-xs',
    md: 'size-11 text-sm',
    lg: 'size-14 text-base',
  }
  const s = sizes[size] ?? sizes.md

  if (src) {
    return (
      <img
        src={src}
        alt={alt || name || ''}
        className={cn(
          'rounded-full object-cover ring-2 ring-white shadow-[var(--shadow-subtle)]',
          s,
          className,
        )}
      />
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full bg-[var(--color-secondary)] font-semibold text-[var(--color-primary)] ring-2 ring-[var(--color-border)]',
        s,
        className,
      )}
      aria-hidden={!name}
    >
      {initials(name || alt)}
    </span>
  )
}
