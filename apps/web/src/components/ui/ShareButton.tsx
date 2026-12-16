import { Share2 } from 'lucide-react'
import type { ComponentProps } from 'react'

type ShareButtonProps = ComponentProps<'button'>

export function ShareButton({ type = 'button', className = '', ...props }: ShareButtonProps) {
  return (
    <button
      type={type}
      aria-label='Udostępnij'
      className={`inline-flex size-16 shrink-0 items-center justify-center rounded-small border border-beige-400 bg-beige-200 text-primary shadow-card transition hover:bg-beige-250 active:translate-y-0.5 active:bg-beige-250 active:shadow-none focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      <Share2 className='size-8' />
    </button>
  )
}
