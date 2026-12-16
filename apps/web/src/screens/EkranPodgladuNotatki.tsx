import { AppHeader } from '../components/AppHeader'
import { NoteDetails } from '../components/NoteDetails'
import { Button } from '../components/ui/Button'
import { getNote } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranPodgladuNotatki({ selectedId, onNavigate }: ScreenProps) {
  const note = selectedId ? getNote(selectedId) : undefined

  return (
    <div className='flex min-h-screen flex-col bg-beige-100 font-sans'>
      <AppHeader
        initials='AK'
        onHomeClick={() => onNavigate('EkranStronyGlownej')}
        onProfileClick={() => onNavigate('EkranProfiluUzytkownika')}
        onMenuClick={() => console.log('menu')}
      />

      <main className='flex flex-col gap-6 px-12 py-10'>
        {!note ? (
          <div className='flex flex-col items-start gap-4'>
            <p className='font-accent text-header-2 text-blue-700'>Nie znaleziono notatki</p>
            <Button variant='secondary' onClick={() => onNavigate('EkranStronyGlownej')}>
              Wróć na stronę główną
            </Button>
          </div>
        ) : (
          <NoteDetails
            note={note}
            onSubjectSelect={(subject) => onNavigate('EkranWyboruSzukanejNotatki', subject)}
            onTopicSelect={(topic) => onNavigate('EkranWyboruSzukanejNotatki', topic)}
            onAuthorSelect={(author) => onNavigate('EkranProfiluUzytkownika', author)}
            onCommentsSelect={(id) => console.log('komentarze', id)}
            onSave={(id) => console.log('zapisano', id)}
            onShare={(id) => onNavigate('EkranUdostepnieniaNotatki', id)}
          />
        )}
      </main>
    </div>
  )
}
