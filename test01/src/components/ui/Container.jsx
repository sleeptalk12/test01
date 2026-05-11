import { cn } from '../../utils/cn.js'

export function Container({ children, className, narrow }) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-6 md:px-10',
        narrow ? 'max-w-3xl' : 'max-w-[1200px]',
        className,
      )}
    >
      {children}
    </div>
  )
}
