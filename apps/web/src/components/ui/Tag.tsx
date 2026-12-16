type Size = 'sm' | 'lg'

type TagProps = {
  label: string
  disabled?: boolean
  selected?: boolean
  size?: Size
  onClick?: () => void
}

const sizes: Record<Size, string> = {
  sm: 'h-6 min-w-34 px-4 font-sans text-small',
  lg: 'h-11 min-w-24 px-6 font-accent text-save',
}

export function Tag({ label, disabled = false, selected = false, size = 'sm', onClick }: TagProps) {
  return (
    <button
      type='button'
      disabled={disabled}
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex max-w-full items-center justify-center truncate rounded-full border border-blue-300 text-blue-700 transition enabled:hover:bg-tag-hover enabled:active:bg-blue-200 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50 ${selected ? 'bg-blue-200' : 'bg-tag-default'} ${sizes[size]}`}
    >
      {label}
    </button>
  )
}
