import { getNotes } from '../../data/api'
import { SearchResultCard } from '../SearchResultCard'

export function SearchResultCardDemo() {
  return (
    <div className='grid grid-cols-3 gap-x-16 gap-y-10 bg-beige-100 p-6'>
      {getNotes().map((n) => (
        <SearchResultCard
          key={n.id}
          note={n}
          onSelect={(id) => console.log('wybrano', id)}
          onSubjectSelect={(subject) => console.log('przedmiot', subject)}
          onAuthorSelect={(author) => console.log('autor', author)}
          onCommentsSelect={(id) => console.log('komentarze', id)}
        />
      ))}
    </div>
  )
}
