import { cn } from '../../utils/cn.js'
import { Icon } from './Icon.jsx'

const styles = {
  default: 'border-[var(--color-border)] bg-white text-[var(--color-text)]',
  success: 'border-[var(--color-accent)] bg-[#f4fadc] text-[var(--color-primary)]',
  error: 'border-red-200 bg-red-50 text-red-900',
}

export function Toast({ children, variant = 'default', onClose, className }) {
  return (
    <div
      role="status"
      className={cn(
        'flex max-w-sm items-start gap-3 rounded-[var(--radius-md)] border px-4 py-3 text-sm shadow-[var(--shadow-elevated)]',
        styles[variant] ?? styles.default,
        className,
      )}
    >
      <span className="flex-1 leading-snug">{children}</span>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="shrink-0 rounded p-0.5 opacity-60 hover:opacity-100"
          aria-label="Close"
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </div>
  )
}
