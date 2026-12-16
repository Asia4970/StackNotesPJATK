import { getNotes } from '../../data/api'
import { NoteDetails } from '../NoteDetails'

export function NoteDetailsDemo() {
  const examples = getNotes().slice(0, 3)

  return (
    <div className='flex flex-col gap-16 bg-beige-100 p-8'>
      {examples.length === 0 && <p>Brak notatek</p>}
      {examples.map((n) => (
        <NoteDetails
          key={n.id}
          note={n}
          onSubjectSelect={(subject) => console.log('przedmiot', subject)}
          onTopicSelect={(topic) => console.log('temat', topic)}
          onAuthorSelect={(author) => console.log('autor', author)}
          onCommentsSelect={(id) => console.log('komentarze', id)}
          onSave={(id) => console.log('zapisano', id)}
          onShare={(id, option) => console.log('udostępnij', id, option)}
        />
      ))}
    </div>
  )
}
