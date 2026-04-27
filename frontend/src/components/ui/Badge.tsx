import { cn } from '@/lib/cn'

type Variant = 'default' | 'blue' | 'success' | 'warning' | 'dark'

interface BadgeProps {
  children: React.ReactNode
  variant?: Variant
  className?: string
}

const variantClasses: Record<Variant, string> = {
  default: 'bg-gray-100 text-gray-700 border border-gray-200',
  blue:    'bg-blue-50 text-blue-700 border border-blue-200',
  success: 'bg-green-50 text-green-700 border-0',
  warning: 'bg-amber-50 text-amber-700 border-0',
  dark:    'bg-white/10 text-white border border-white/20',
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1',
        'text-xs font-semibold tracking-wide uppercase',
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}
