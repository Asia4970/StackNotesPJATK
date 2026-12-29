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

// Warianty jak przycisk "zapisz" z Figmy
const variants: Record<Variant, string> = {
  primary:
    'border border-beige-300 bg-beige-200 text-blue-500 shadow-card hover:bg-beige-300',
  secondary:
    'border border-beige-300 bg-beige-100 text-blue-500 shadow-card hover:bg-beige-200',
  ghost: 'text-blue-500 hover:bg-beige-200',
  danger: 'bg-danger text-white hover:bg-danger/90',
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