import { cn } from '../../utils/cn.js'

export function List({ children, className, ordered = false, ...props }) {
  const Tag = ordered ? 'ol' : 'ul'
  return (
    <Tag
      className={cn(
        ordered ? 'list-decimal pl-5' : 'list-none',
        'm-0 space-y-2 p-0 text-sm text-[var(--color-text)]',
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  )
}

export function ListItem({ children, className, bullet }) {
  if (bullet) {
    return (
      <li className={cn('flex gap-3', className)}>
        <span
          className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--color-accent)]"
          aria-hidden
        />
        <span>{children}</span>
      </li>
    )
  }
  return <li className={className}>{children}</li>
}
