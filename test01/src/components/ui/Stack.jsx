import { cn } from '../../utils/cn.js'

export function Stack({ children, className, gap = 'md', horizontal = false }) {
  const gaps = { sm: 'gap-2', md: 'gap-4', lg: 'gap-8' }
  return (
    <div
      className={cn(
        'flex',
        horizontal ? 'flex-row flex-wrap items-center' : 'flex-col',
        gaps[gap] ?? gaps.md,
        className,
      )}
    >
      {children}
    </div>
  )
}
