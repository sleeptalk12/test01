import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { cn } from '../../utils/cn.js'
import { Icon } from './Icon.jsx'

export function Modal({ open, onClose, title, children, className }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-[rgba(18,18,18,0.45)] backdrop-blur-[2px] transition-opacity"
        aria-label="Close overlay"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        className={cn(
          'relative z-10 w-full max-w-md rounded-[var(--radius-lg)] bg-white p-6 shadow-[var(--shadow-elevated)]',
          className,
        )}
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          {title && (
            <h2 className="[font-family:var(--font-display)] text-xl font-normal text-[var(--color-primary)]">
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-full p-1 text-[var(--color-text-muted)] transition-colors hover:bg-[var(--color-secondary)] hover:text-[var(--color-primary)]"
            aria-label="Close"
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="text-sm leading-relaxed text-[var(--color-text)]">{children}</div>
      </div>
    </div>,
    document.body,
  )
}
