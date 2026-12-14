import { EllipsisVertical, House } from 'lucide-react'
import { Logo } from './ui/Logo'
import { ProfileButton } from './ui/ProfileButton'

type AppHeaderProps = {
  initials: string
  onHomeClick: () => void
  onProfileClick: () => void
  onMenuClick: () => void
}

const iconButton =
  'inline-flex shrink-0 items-center justify-center rounded-full p-2 text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'

export function AppHeader({ initials, onHomeClick, onProfileClick, onMenuClick }: AppHeaderProps) {
  return (
    <header className='flex items-center gap-4 bg-tag-default px-12 py-3'>
      <Logo className='h-12 text-xl' />
      <div className='ml-auto flex items-center gap-4'>
        <button
          type='button'
          aria-label='Strona główna'
          onClick={onHomeClick}
          className={iconButton}
        >
          <House className='size-7' />
        </button>
        <ProfileButton initials={initials} size='sm' onClick={onProfileClick} />
        <button type='button' aria-label='Menu' onClick={onMenuClick} className={iconButton}>
          <EllipsisVertical className='size-7' />
        </button>
      </div>
    </header>
  )
}
