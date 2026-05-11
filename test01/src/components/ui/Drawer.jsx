import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../utils/cn.js'
import { Icon } from './Icon.jsx'

export function Drawer({ open, onClose, title, children, side = 'right', className }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  const sideCls =
    side === 'right'
      ? 'right-0 top-0 h-full max-w-full translate-x-0 border-l'
      : 'left-0 top-0 h-full max-w-full border-r'

  return createPortal(
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(18,18,18,0.35)]"
        aria-label="Close overlay"
        onClick={onClose}
      />
      <aside
        className={cn(
          'absolute flex w-[min(100%,380px)] flex-col border-[var(--color-border)] bg-white shadow-[var(--shadow-elevated)]',
          sideCls,
          className,
        )}
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
          {title && (
            <h2 className="text-base font-semibold text-[var(--color-primary)]">{title}</h2>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-full p-1 text-[var(--color-text-muted)] hover:bg-[var(--color-secondary)]"
            aria-label="Close"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5 text-sm text-[var(--color-text)]">{children}</div>
      </aside>
    </div>,
    document.body,
  )
}
