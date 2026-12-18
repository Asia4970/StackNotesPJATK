import { Button } from './ui/Button'

type HomeButtonProps = {
  onGoHome: () => void
}

export function HomeButton({ onGoHome }: HomeButtonProps) {
  return (
    <Button
      aria-label='Strona główna'
      className='size-12 color-blue-700 px-0 color-blue-700'
      onClick={onGoHome}
    >
      <svg
        xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
        className='size-6'
        aria-hidden='true'
      >
        <path d='M3 11l9-8 9 8' />
        <path d='M5 10v10h14V10' />
        <path d='M10 20v-6h4v6' />
      </svg>
    </Button>
  )
}
