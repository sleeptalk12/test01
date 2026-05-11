import { useEffect, useRef, useState } from 'react'
import { cn } from '../../utils/cn.js'

export function Popover({ trigger, children, className }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    function handle(e) {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  return (
    <div className={cn('relative inline-block', className)} ref={ref}>
      <div
        className="inline-flex cursor-pointer"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            setOpen((v) => !v)
          }
        }}
        role="presentation"
      >
        {trigger}
      </div>
      {open && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-30 min-w-[220px] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-3 text-sm shadow-[var(--shadow-elevated)]">
          {children}
        </div>
      )}
    </div>
  )
}
