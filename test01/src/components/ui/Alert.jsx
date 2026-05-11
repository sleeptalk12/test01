import { cn } from '../../utils/cn.js'
import { Icon } from './Icon.jsx'

const variants = {
  info: 'border-[var(--color-border)] bg-[var(--color-secondary)] text-[var(--color-text)]',
  success: 'border-[var(--color-accent)] bg-[#f4fadc] text-[var(--color-primary)]',
  warning: 'border-amber-200 bg-amber-50 text-amber-950',
  error: 'border-red-200 bg-red-50 text-red-950',
}

export function Alert({ children, title, variant = 'info', className, onClose }) {
  return (
    <div
      role="alert"
      className={cn(
        'flex gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-sm',
        variants[variant] ?? variants.info,
        className,
      )}
    >
      <div className="min-w-0 flex-1">
        {title && <p className="mb-1 font-semibold text-[var(--color-primary)]">{title}</p>}
        <div className="leading-relaxed">{children}</div>
      </div>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 self-start rounded p-0.5 opacity-60 hover:opacity-100"
          aria-label="Close"
        >
          <Icon name="close" size={18} />
        </button>
      )}
    </div>
  )
}
