import { getNotes } from '../../data/api'
import { NoteDetails } from '../NoteDetails'

export function NoteDetailsDemo() {
  const notes = getNotes()
  const examples = [notes[6], notes[1], notes[12]].filter((n) => n !== undefined)

  return (
    <div className='flex flex-col gap-16 bg-beige-100 p-8'>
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
