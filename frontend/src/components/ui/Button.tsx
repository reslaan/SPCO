import { forwardRef } from 'react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
}

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-amber-500 text-white shadow-sm hover:bg-amber-600 hover:shadow-md active:scale-[0.97] active:shadow-sm',
  secondary:
    'bg-blue-700 text-white shadow-sm hover:bg-blue-800 hover:shadow-md active:scale-[0.97]',
  ghost:
    'bg-transparent text-gray-600 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-900',
  outline:
    'bg-transparent border border-current hover:bg-gray-50 active:scale-[0.97]',
}

const sizeClasses: Record<Size, string> = {
  sm: 'h-8  px-3.5 text-xs  gap-1.5 rounded-md',
  md: 'h-10 px-5   text-sm  gap-2   rounded-lg',
  lg: 'h-12 px-7   text-sm  gap-2.5 rounded-lg',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(
        'inline-flex items-center justify-center font-semibold',
        'transition-all duration-150 ease-out cursor-pointer select-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-500/50',
        'disabled:opacity-50 disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  ),
)

Button.displayName = 'Button'
