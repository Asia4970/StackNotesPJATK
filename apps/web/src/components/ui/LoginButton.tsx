import type { ComponentProps } from 'react'
import { Button } from './Button'

type LoginButtonProps = ComponentProps<typeof Button> & {
  label?: string
}

export function LoginButton({
  variant = 'primary',
  size = 'lg',
  label = 'Zaloguj',
  children,
  ...props
}: LoginButtonProps) {
  return (
    <Button variant={variant} size={size} {...props}>
      {children}
    </Button>
  )
}
