import { useState } from 'react'
import { cn } from '../../utils/cn.js'

export function Tabs({ tabs, defaultId, className }) {
  const [active, setActive] = useState(defaultId ?? tabs[0]?.id)
  const current = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <div className={cn('w-full', className)}>
      <div
        role="tablist"
        className="flex flex-wrap gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-1"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              'rounded-full px-5 py-2 text-sm font-medium transition-[background-color,color,transform] duration-300',
              active === tab.id
                ? 'bg-white text-[var(--color-primary)] shadow-[var(--shadow-subtle)]'
                : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-6 text-sm leading-relaxed text-[var(--color-text)]" role="tabpanel">
        {current?.content}
      </div>
    </div>
  )
}
