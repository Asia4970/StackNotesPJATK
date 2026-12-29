import { NoteCard } from '../components/NoteCard'
import { Logo } from '../components/ui/Logo'
import { getNotes, getSharedNotes } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranMoichNotatek({ onNavigate }: ScreenProps) {
  const notes = getNotes()
  const sharedNotes = getSharedNotes()

  return (
    <div className='min-h-screen bg-beige-100 font-accent text-blue-700'>
      <main className='mx-auto flex max-w-app flex-col gap-8 p-8'>
        <Logo
          onClick={(e) => {
            e.preventDefault()
            onNavigate('EkranStronyGlownej')
          }}
        />

        <h1 className='text-header-1 font-normal'>Wszystkie notatki</h1>

        <h2 className='text-header-2 font-normal'>Ostatnie notatki</h2>
        {notes.length === 0 && <p>Brak notatek</p>}
        <div className='grid grid-cols-3 gap-6'>
          {notes.slice(0, 3).map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onSelect={(id) => onNavigate('EkranUdostepnieniaNotatki', id)}
            />
          ))}
        </div>

        <hr className='border-beige-300' />

        <h2 className='text-header-2 font-normal'>Udostępnione notatki</h2>
        {sharedNotes.length === 0 && <p>Brak udostępnionych notatek</p>}
        <div className='grid grid-cols-3 gap-6'>
          {sharedNotes.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onSelect={(id) => onNavigate('EkranUdostepnieniaNotatki', id)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}