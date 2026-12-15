import { Button } from '../components/ui/Button'
import { getNotes, getSharedNotes } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranMoichNotatek({ onNavigate }: ScreenProps) {
  const notes = getNotes()
  const sharedNotes = getSharedNotes()

  return (
    <main className='mx-auto flex max-w-7xl flex-col gap-6 p-8'>
      <h1>Wszystkie notatki</h1>

      <h2>Ostatnie notatki</h2>
      {notes.length === 0 && <p>Brak notatek</p>}
      <div className='grid grid-cols-3 gap-6'>
        {notes.slice(0, 3).map((n) => (
          <div key={n.id} className='flex flex-col gap-2'>
            <p>Tu będzie NoteCard: {n.title}</p>
            <Button
              variant='secondary'
              onClick={() => onNavigate('EkranUdostepnieniaNotatki', n.id)}
            >
              Udostępnij
            </Button>
          </div>
        ))}
      </div>

      <h2>Udostępnione notatki</h2>
      {sharedNotes.length === 0 && <p>Brak udostępnionych notatek</p>}
      <div className='grid grid-cols-3 gap-6'>
        {sharedNotes.map((n) => (
          <p key={n.id}>Tu będzie SharedNoteCard: {n.title}</p>
        ))}
      </div>
    </main>
  )
}
