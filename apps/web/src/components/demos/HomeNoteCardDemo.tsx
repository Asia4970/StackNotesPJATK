import { getNotes } from '../../data/api'
import { HomeNoteCard } from '../HomeNoteCard'

export function HomeNoteCardDemo() {
  const notes = getNotes()

  return (
    <div className='grid grid-cols-3 gap-6'>
      {notes.length === 0 && <p>Brak notatek</p>}
      {notes.map((n) => (
        <HomeNoteCard
          key={n.id}
          note={n}
          showBookmark
          onSelect={(id) => console.log('wybrano', id)}
          onSubjectSelect={(subject) => console.log('przedmiot', subject)}
          onBookmark={(id) => console.log('zapisano', id)}
          onCommentsSelect={(id) => console.log('komentarze', id)}
        />
      ))}
    </div>
  )
}
