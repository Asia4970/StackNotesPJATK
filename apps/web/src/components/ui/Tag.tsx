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
      className='inline-flex h-6 min-w-34 max-w-full items-center justify-center truncate rounded-full border border-blue-300 bg-tag-default px-4 font-sans text-small text-blue-700 transition hover:bg-tag-hover active:bg-blue-100 focus-visible:outline-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:opacity-50'
    >
      {label}
    </button>
  )
}
