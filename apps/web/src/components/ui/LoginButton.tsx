import type { ComponentProps } from 'react'

type LoginButtonProps = ComponentProps<'button'> & {
  label?: string
}

export function LoginButton({
  label = 'Zaloguj',
  children,
  className = '',
  type = 'button',
  ...props
}: LoginButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex h-16 w-[201px] shrink-0 items-center justify-center rounded-full border border-[#96AFC6] bg-color-blue-500 px-6 font-normal text-[28px] leading-none text-color-white transition hover:bg-color-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-color-blue-700 disabled:pointer-events-none disabled:opacity-50 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}