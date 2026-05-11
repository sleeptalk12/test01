import { cn } from '../../utils/cn.js'

const ELLIPSIS = 'ellipsis'

function pageItems(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const set = new Set([1, total, page - 1, page, page + 1])
  const sorted = [...set].filter((n) => n >= 1 && n <= total).sort((a, b) => a - b)
  const out = []
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) out.push(ELLIPSIS)
    out.push(sorted[i])
  }
  return out
}

export function Pagination({ page, totalPages, onPageChange, className }) {
  const items = pageItems(page, totalPages)

  return (
    <nav className={cn('flex flex-wrap items-center gap-2', className)} aria-label="Pagination">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange?.(page - 1)}
        className="rounded-full border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] disabled:opacity-40"
      >
        Prev
      </button>
      {items.map((p, idx) =>
        p === ELLIPSIS ? (
          <span key={`e-${idx}`} className="px-1 text-[var(--color-text-muted)]">
            ...
          </span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange?.(p)}
            className={cn(
              'min-w-10 rounded-full px-3 py-2 text-sm transition-colors',
              p === page
                ? 'bg-[var(--color-primary)] text-white'
                : 'border border-transparent text-[var(--color-text)] hover:bg-[var(--color-secondary)]',
            )}
          >
            {p}
          </button>
        ),
      )}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange?.(page + 1)}
        className="rounded-full border border-[var(--color-border)] bg-white px-3 py-2 text-sm text-[var(--color-text)] transition-colors hover:border-[var(--color-primary)] disabled:opacity-40"
      >
        Next
      </button>
    </nav>
  )
}
