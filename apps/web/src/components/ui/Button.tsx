import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = ComponentProps<'button'> & {
  variant?: Variant
  size?: Size
}

// Klasy wspólne dla wszystkich wariantów
const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

// Warianty z Figmy (Variant = Primary/Secondary)
const variants: Record<Variant, string> = {
  primary: 'bg-blue-500 text-white shadow-card hover:bg-blue-700',
  secondary:
    'border border-blue-300 bg-blue-100 text-blue-700 shadow-card hover:bg-blue-300',
  ghost: 'text-blue-500 hover:bg-blue-100',
  danger: 'bg-danger text-on-primary hover:bg-danger/90',
}

// Rozmiary z Figmy (Size = Small/Medium/Large)
const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-base',
  lg: 'h-12 px-6 text-lg',
}

export function Button({
  variant = 'primary',
  size = 'md',
  type = 'button',
  className = '',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  )
}
