import { useState } from 'react'
import { HomeNoteCard } from '../components/HomeNoteCard'
import { Sidebar } from '../components/Sidebar'
import { TopBar } from '../components/TopBar'
import { getNotes } from '../data/api'
import type { Note, ScreenProps } from '../types'

export function EkranStronyGlownej({ onNavigate }: ScreenProps) {
  const [activeMenu, setActiveMenu] = useState('home')

  const notes = getNotes()
  const recent = notes.slice(0, 3)
  const popular = [...notes].sort((a, b) => b.likes - a.likes).slice(0, 6)

  function handleMenu(item: string) {
    setActiveMenu(item)
    if (item === 'search') onNavigate('EkranWyboruSzukanejNotatki')
    if (item === 'folders') onNavigate('EkranMoichNotatek')
  }

  function renderGrid(list: Note[], emptyText: string, showBookmark: boolean) {
    if (list.length === 0) {
      return <p className='text-muted'>{emptyText}</p>
    }
    return (
      <div className='grid grid-cols-3 gap-6'>
        {list.map((n) => (
          <HomeNoteCard
            key={n.id}
            note={n}
            showBookmark={showBookmark}
            onSelect={(id) => onNavigate('EkranPodgladuNotatki', id)}
            onSubjectSelect={(subject) => onNavigate('EkranWyboruSzukanejNotatki', subject)}
            onBookmark={(id) => console.log('zapisano', id)}
            onCommentsSelect={(id) => onNavigate('EkranPodgladuNotatki', id)}
          />
        ))}
      </div>
    )
  }

  return (
    <div className='flex min-h-screen bg-beige-100 font-sans'>
      <Sidebar active={activeMenu} onSelect={handleMenu} />

      <main className='flex flex-1 flex-col gap-8 p-6'>
        <TopBar
          initials='AK'
          onProfileClick={() => onNavigate('EkranProfiluUzytkownika')}
          onNotificationsClick={() => console.log('powiadomienia')}
          onMenuClick={() => console.log('menu')}
        />

        <section className='flex flex-col gap-4 px-6'>
          <h2 className='font-accent text-header-1 font-normal text-black'>Ostatnio przeglądane</h2>
          {renderGrid(recent, 'Brak przeglądanych notatek', false)}
        </section>

        <hr className='mx-6 border-beige-300' />

        <section className='flex flex-col gap-4 px-6'>
          <h2 className='font-accent text-header-1 font-normal text-black'>Popularne notatki</h2>
          {renderGrid(popular, 'Brak notatek', true)}
        </section>
      </main>
    </div>
  )
}
