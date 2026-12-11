type TagProps = {
  label: string
  disabled?: boolean
  onClick?: () => void
}

export function Tag({ label, disabled = false, onClick }: TagProps) {
  return (
    <button
      type='button'
      disabled={disabled}
      onClick={onClick}
      className='inline-flex h-8 w-41 items-center justify-center rounded-full bg-tag-default font-sans text-tag text-blue-700 enabled:hover:bg-tag-hover enabled:active:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
    >
      {label}
    </button>
  )
}
