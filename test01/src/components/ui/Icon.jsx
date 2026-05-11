import { cn } from '../../utils/cn.js'

const paths = {
  arrowRight: 'M5 12h14m-4 4l4-4-4-4',
  chevronDown: 'M6 9l6 6 6-6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6L6 18',
  search: 'M10.5 10.5L16 16M6 11a5 5 0 1010 0 5 5 0 00-10 0z',
  check: 'M5 13l4 4L19 7',
  mail: 'M4 6h16v12H4zm0 0l8 6 8-6',
  sparkles: 'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6l1.4 1.4m10 10l1.4 1.4M5.6 18.4l1.4-1.4m10-10l1.4-1.4',
  external: 'M14 3h7v7m0-7L10 14M5 21l9-9',
}

export function Icon({ name, className, size = 20, strokeWidth = 1.75 }) {
  const d = paths[name]
  if (!d) return null
  return (
    <svg
      className={cn('shrink-0 text-current', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={d} />
    </svg>
  )
}
