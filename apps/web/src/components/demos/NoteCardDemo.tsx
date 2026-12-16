import { getNotes } from '../../data/api'
import { NoteCard } from '../NoteCard'

export function NoteCardDemo() {
  return (
    <div className='grid grid-cols-3 gap-6'>
      {getNotes().map((n) => (
        <NoteCard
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
