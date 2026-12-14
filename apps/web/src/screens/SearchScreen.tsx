import { useState } from 'react'
import { AppHeader } from '../components/AppHeader'
import { SearchResultCard } from '../components/SearchResultCard'
import { SearchField } from '../components/ui/Search'
import { getNotes } from '../data/api'
import type { ScreenProps } from '../types'

export function SearchScreen({ selectedId, onNavigate }: ScreenProps) {
  const [query, setQuery] = useState(selectedId ?? '')

  const words = query
    .toLowerCase()
    .split(' ')
    .filter((w) => w !== '')
  const results = getNotes().filter((n) => {
    if (words.length === 0) return true
    const text = `${n.title} ${n.subject} ${n.author} ${n.topics.join(' ')}`.toLowerCase()
    return words.some((w) => text.includes(w))
  })

  return (
    <div className='flex min-h-screen flex-col bg-beige-100 font-sans'>
      <AppHeader
        initials='AK'
        onHomeClick={() => onNavigate('home')}
        onProfileClick={() => onNavigate('profile', 'AK')}
        onMenuClick={() => console.log('menu')}
      />

      <main className='flex flex-col gap-8 px-12 py-6'>
        <div className='max-w-4xl px-12'>
          <SearchField value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>

        <hr className='border-beige-300' />

        {results.length === 0 && <p className='text-muted'>Nie znaleziono notatek</p>}

        <div className='grid grid-cols-3 gap-x-16 gap-y-10 px-6'>
          {results.map((n) => (
            <SearchResultCard
              key={n.id}
              note={n}
              onSelect={(id) => onNavigate('details', id)}
              onSubjectSelect={(subject) => onNavigate('search', subject)}
              onAuthorSelect={(author) => onNavigate('profile', author)}
              onCommentsSelect={(id) => onNavigate('details', id)}
            />
          ))}
        </div>
      </main>
    </div>
  )
}
