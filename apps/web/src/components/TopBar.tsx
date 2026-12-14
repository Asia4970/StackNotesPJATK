import { Bell, EllipsisVertical, Search } from 'lucide-react'
import { ProfileButton } from './ui/ProfileButton'

type TopBarProps = {
  initials: string
  onProfileClick: () => void
  onNotificationsClick: () => void
  onMenuClick: () => void
}

const iconButton =
  'inline-flex shrink-0 items-center justify-center rounded-full p-2 text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'

export function TopBar({ initials, onProfileClick, onNotificationsClick, onMenuClick }: TopBarProps) {
  return (
    <header className='flex items-center gap-4 rounded-2xl bg-tag-default px-10 py-8'>
      <label className='flex h-12 flex-1 items-center gap-3 rounded-2xl bg-white px-6 text-blue-500'>
        <Search className='size-6 shrink-0' />
        <input
          type='search'
          placeholder='Szukaj'
          className='w-full bg-transparent text-xl text-blue-500 outline-none placeholder:text-blue-500'
        />
      </label>
      <button type='button' aria-label='Powiadomienia' onClick={onNotificationsClick} className={iconButton}>
        <Bell className='size-7' />
      </button>
      <ProfileButton initials={initials} size='sm' onClick={onProfileClick} />
      <button type='button' aria-label='Menu' onClick={onMenuClick} className={iconButton}>
        <EllipsisVertical className='size-8' />
      </button>
    </header>
  )
}