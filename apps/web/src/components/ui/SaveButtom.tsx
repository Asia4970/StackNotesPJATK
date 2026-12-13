import { Bookmark } from 'lucide-react'
import type { ComponentProps } from 'react'

type SaveButtonProps = ComponentProps<'button'> & {
  saved?: boolean
}

export function SaveButtom({
  saved = false,
  type = 'button',
  className = '',
  ...props
}: SaveButtonProps) {
  return (
    <button
      type={type}
      aria-pressed={saved}
      className={`inline-flex h-12 items-center justify-center gap-6 rounded-lg border border-border bg-surface px-6 text-body text-primary shadow-card hover:brightness-95 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      <Bookmark className={`size-6 ${saved ? 'fill-primary' : ''}`} />
      zapisz
    </button>
  )
}
