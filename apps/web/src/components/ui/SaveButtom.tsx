import { Bookmark } from 'lucide-react'
import type { ComponentProps } from 'react'

type SaveButtonProps = ComponentProps<'button'> & {
  saved?: boolean
  iconOnly?: boolean
}

export function SaveButtom({
  saved = false,
  iconOnly = false,
  type = 'button',
  className = '',
  ...props
}: SaveButtonProps) {
  if (iconOnly) {
    return (
      <button
        type={type}
        aria-pressed={saved}
        aria-label='Zapisz'
        className={`inline-flex shrink-0 items-center justify-center rounded-full p-1 text-primary transition hover:bg-blue-100 active:bg-blue-300 focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        {...props}
      >
        <Bookmark className={`size-6 ${saved ? 'fill-primary' : ''}`} />
      </button>
    )
  }

  return (
    <button
      type={type}
      aria-pressed={saved}
      className={`inline-flex h-17 w-50 items-center justify-center gap-5 rounded-small border border-beige-400 px-6 font-accent text-save text-primary shadow-card transition hover:bg-beige-250 active:translate-y-0.5 active:bg-beige-250 active:shadow-none focus-visible:outline-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${saved ? 'bg-beige-250' : 'bg-beige-200'} ${className}`}
      {...props}
    >
      <Bookmark className={`size-11 shrink-0 ${saved ? 'fill-primary' : ''}`} />
      {saved ? 'zapisano' : 'zapisz'}
    </button>
  )
}
