import { cn } from '../../utils/cn.js'

export function Tooltip({ children, content, className }) {
  return (
    <span className={cn('group relative inline-flex', className)}>
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-sm)] bg-[var(--color-primary)] px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-[var(--shadow-subtle)] transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100"
      >
        {content}
      </span>
    </span>
  )
}
