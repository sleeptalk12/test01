import { cn } from '../../utils/cn.js'

export function Table({ children, className, ...props }) {
  return (
    <div className="w-full overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] shadow-[var(--shadow-subtle)]">
      <table
        className={cn('w-full min-w-[520px] border-collapse text-left text-sm', className)}
        {...props}
      >
        {children}
      </table>
    </div>
  )
}

export function THead({ children, className }) {
  return (
    <thead className={cn('bg-[var(--color-surface)] text-[var(--color-text-muted)]', className)}>
      {children}
    </thead>
  )
}

export function TBody({ children, className }) {
  return <tbody className={cn('divide-y divide-[var(--color-border)] bg-white', className)}>{children}</tbody>
}

export function Tr({ children, className }) {
  return <tr className={cn('transition-colors hover:bg-[var(--color-secondary)]/60', className)}>{children}</tr>
}

export function Th({ children, className }) {
  return (
    <th className={cn('px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.08em]', className)}>
      {children}
    </th>
  )
}

export function Td({ children, className }) {
  return <td className={cn('px-4 py-3 text-[var(--color-text)]', className)}>{children}</td>
}
