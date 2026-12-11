import type { ComponentProps } from 'react'

type LogoProps = ComponentProps<'a'>

export function Logo({
  href = '/',
  className = '',
  children = 'StacksNotesPJATK',
  ...props
}: LogoProps) {
  return (
    <a
      href={href}
      className={`inline-flex h-18 w-76 items-center justify-center rounded-card border border-blue-300 bg-blue-500 font-sans text-stack-notes font-light text-white no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${className}`}
      {...props}
    >
      {children}
    </a>
  )
}
