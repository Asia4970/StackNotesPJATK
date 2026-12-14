import type { ComponentProps } from 'react'

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

type ProfileButtonProps = ComponentProps<'button'> & {
  initials: string
  variant?: Variant
  size?: Size
}

const variants: Record<Variant, string> = {
  primary:
    'bg-blue-500 text-white hover:bg-blue-700 focus-visible:outline-blue-700',
  secondary:
    'bg-beige-100 text-blue-700 border border-blue-300 hover:bg-beige-200 focus-visible:outline-blue-500',
}

const sizes: Record<Size, string> = {
    sm: 'size-12 text-xl',
  md: 'size-18 text-lg',
}

export function ProfileButton({
  initials,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  ...props
}: ProfileButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {initials}
    </button>
  )
}
