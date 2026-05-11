import { cn } from '../../utils/cn.js'

export function Breadcrumb({ items, className }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('text-sm text-[var(--color-text-muted)]', className)}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <li key={item.href ?? item.label} className="flex items-center gap-2">
            {i > 0 && <span className="text-[var(--color-border)]">/</span>}
            {i === items.length - 1 ? (
              <span className="font-medium text-[var(--color-primary)]">{item.label}</span>
            ) : (
              <a href={item.href ?? '#'} className="transition-colors hover:text-[var(--color-primary)]">
                {item.label}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
