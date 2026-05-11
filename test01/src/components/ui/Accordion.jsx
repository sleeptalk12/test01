import { useState } from 'react'
import { cn } from '../../utils/cn.js'
import { Icon } from './Icon.jsx'

export function Accordion({ items, className, allowMultiple = false }) {
  const [open, setOpen] = useState(() => new Set())

  function toggle(id) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
      } else {
        if (!allowMultiple) next.clear()
        next.add(id)
      }
      return next
    })
  }

  return (
    <div className={cn('divide-y divide-[var(--color-border)] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white', className)}>
      {items.map((item) => {
        const isOpen = open.has(item.id)
        return (
          <div key={item.id} className="bg-white">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[var(--color-primary)] transition-colors hover:bg-[var(--color-surface)]"
              aria-expanded={isOpen}
            >
              {item.title}
              <Icon
                name="chevronDown"
                className={cn('transition-transform duration-300', isOpen && 'rotate-180')}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[var(--color-border)] px-5 pb-4 pt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {item.content}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
