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
    'bg-color-blue-500 text-color-white hover:bg-color-blue-700 focus-visible:outline-color-blue-700',
  secondary:
    'bg-color-beige-100 text-color-blue-700 border border-color-blue-300 hover:bg-color-beige-200 focus-visible:outline-color-blue-500',
}

const sizes: Record<Size, string> = {
  sm: 'h-12 w-12 text-sm',
  md: 'h-[70px] w-[72px] text-lg',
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
