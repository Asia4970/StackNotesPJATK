import { getNotes } from '../../data/api'
import { NoteCard } from '../NoteCard'

export function NoteCardDemo() {
  const notes = getNotes()

  return (
    <div className='grid grid-cols-3 gap-6'>
      {notes.length === 0 && <p>Brak notatek</p>}
      {notes.map((n) => (
        <NoteCard key={n.id} note={n} onSelect={(id) => console.log('wybrano', id)} />
      ))}
    </div>
  )
}
