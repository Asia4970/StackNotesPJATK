import { AppHeader } from '../components/AppHeader'
import { NoteDetails } from '../components/NoteDetails'
import { Button } from '../components/ui/Button'
import { getNote } from '../data/api'
import type { ScreenProps } from '../types'

export function DetailsScreen({ selectedId, onNavigate }: ScreenProps) {
  const note = selectedId ? getNote(selectedId) : undefined

  return (
    <div className='flex min-h-screen flex-col bg-beige-100 font-sans'>
      <AppHeader
        initials='AK'
        onHomeClick={() => onNavigate('home')}
        onProfileClick={() => onNavigate('profile', 'AK')}
        onMenuClick={() => console.log('menu')}
      />

      <main className='flex flex-col gap-6 px-12 py-10'>
        {!note ? (
          <div className='flex flex-col items-start gap-4'>
            <p className='font-accent text-header-2 text-blue-700'>Nie znaleziono notatki</p>
            <Button onClick={() => onNavigate('home')}>Wróć na stronę główną</Button>
          </div>
        ) : (
          <NoteDetails
            note={note}
            onSubjectSelect={(subject) => onNavigate('search', subject)}
            onTopicSelect={(topic) => onNavigate('search', topic)}
            onAuthorSelect={(author) => onNavigate('profile', author)}
            onCommentsSelect={(id) => console.log('komentarze', id)}
            onSave={(id) => console.log('zapisano', id)}
            onShare={(id, option) => console.log('udostępnij', id, option)}
          />
        )}
      </main>
    </div>
  )
}
