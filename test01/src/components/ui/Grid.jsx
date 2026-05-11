import { cn } from '../../utils/cn.js'

export function Grid({ children, className, cols = 3, gap = 'lg' }) {
  const gaps = { sm: 'gap-4', md: 'gap-6', lg: 'gap-8' }
  const gridCols = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }
  return (
    <div
      className={cn('grid', gridCols[cols] ?? gridCols[3], gaps[gap] ?? gaps.lg, className)}
    >
      {children}
    </div>
  )
}
