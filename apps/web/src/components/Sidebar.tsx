import type { LucideIcon } from 'lucide-react'
import { CircleHelp, Folder, GraduationCap, House, Search, Settings, Trophy } from 'lucide-react'
import { Logo } from './ui/Logo'

type SidebarProps = {
  active: string
  onSelect: (item: string) => void
}

type Item = { id: string; label: string; icon: LucideIcon }

const mainItems: Item[] = [
  { id: 'home', label: 'Strona główna', icon: House },
  { id: 'search', label: 'Szukaj notatek', icon: Search },
  { id: 'folders', label: 'Moje foldery', icon: Folder },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
  { id: 'partners', label: 'Partnerzy', icon: GraduationCap },
]

const bottomItems: Item[] = [
  { id: 'settings', label: 'Ustawienia', icon: Settings },
  { id: 'help', label: 'Pomoc', icon: CircleHelp },
]

export function Sidebar({ active, onSelect }: SidebarProps) {
  function renderItem(item: Item) {
    const isActive = item.id === active
    const Icon = item.icon
    return (
      <button
        key={item.id}
        type='button'
        aria-current={isActive ? 'page' : undefined}
        onClick={() => onSelect(item.id)}
        className={`flex w-full items-center gap-4 rounded-button px-4 py-2 text-left text-header-3 font-normal text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700 ${isActive ? 'bg-blue-100' : ''}`}
      >
        <Icon className='size-6 shrink-0' />
        {item.label}
      </button>
    )
  }

  return (
    <aside className='sticky top-0 flex h-screen w-80 shrink-0 flex-col gap-6 overflow-y-auto border-r border-beige-300 px-4 py-6'>
      <Logo className='self-center' />
      <nav className='flex flex-col gap-2'>{mainItems.map(renderItem)}</nav>
      <hr className='border-beige-300' />
      <nav className='flex flex-col gap-2'>{bottomItems.map(renderItem)}</nav>
      <div className='mt-auto flex flex-col items-center gap-4 rounded-button bg-blue-100 p-6 text-center font-accent text-header-2 font-normal text-blue-500'>
        <GraduationCap className='size-20' />
        Zbieraj punkty i odbieraj nagrody!
      </div>
    </aside>
  )
}
