import { useState } from 'react'
import { HomeButton } from '../components/HomeButton'
import { Button } from '../components/ui/Button'
import { Logo } from '../components/ui/Logo'
import {
  getCurrentUser,
  getFolderNotes,
  getFolders,
  getNoteDrafts,
} from '../data/api'
import type { ScreenProps } from '../types'

type Tab = 'moje' | 'foldery' | 'robocze'

export function EkranProfiluUzytkownika({ onNavigate }: ScreenProps) {
  const [tab, setTab] = useState<Tab>('moje')
  const user = getCurrentUser()
  const folders = getFolders()
  const drafts = getNoteDrafts()

  return (
    <div className='flex min-h-screen flex-col bg-beige-100 text-black'>
      <header className='flex items-center justify-between bg-tag-default px-8 py-4'>
        <Logo
          onClick={(e) => {
            e.preventDefault()
            onNavigate('EkranStronyGlownej')
          }}
        />
        <HomeButton onGoHome={() => onNavigate('EkranStronyGlownej')} />{' '}
      </header>

      <main className='flex flex-1 p-8'>
        <div className='grid w-full grid-cols-4 gap-6 rounded-card bg-blue-500 p-6'>
          <nav className='col-span-1 flex flex-col gap-3 rounded-card bg-beige-100 p-6'>
            <Button
              className={tab === 'moje' ? 'bg-beige-200 text-black' : 'bg-white text-black'}
              onClick={() => setTab('moje')}
            >
              Moje
            </Button>
            <Button
              className='bg-white text-black'
              onClick={() => onNavigate('EkranUdostepnieniaNotatki')}
            >
              Dodaj notatkę
            </Button>
            <Button className='bg-white text-black' disabled>
              Moje notatki
            </Button>
            <Button
              className={tab === 'foldery' ? 'bg-beige-200 text-black' : 'bg-white text-black'}
              onClick={() => setTab('foldery')}
            >
              Foldery
</Button>
<Button
  className={tab === 'robocze' ? 'bg-beige-200 text-black' : 'bg-white text-black'}
  onClick={() => setTab('robocze')}
>
  Wersje robocze
</Button>
<Button className='bg-white text-black' disabled>
  Ustawienia
</Button>
          </nav>

          <section className='col-span-3 flex flex-col items-center gap-6 rounded-card bg-beige-100 p-8'>
            {tab === 'moje' && (
              <>
                <div className='flex size-48 items-center justify-center rounded-full bg-blue-100 text-h1 text-blue-700'>
                  {user.firstName[0]}
                  {user.lastName[0]}
                </div>
                <div className='flex w-full max-w-md flex-col gap-3 text-center'>
                  <p className='truncate rounded-full bg-white py-2'>{user.firstName}</p>
                  <p className='truncate rounded-full bg-white py-2'>{user.lastName}</p>
                  <p className='truncate rounded-full bg-white py-2'>{user.fieldOfStudy}</p>
                  <p className='truncate rounded-full bg-white py-2'>{user.email}</p>
                </div>
              </>
            )}

            {tab === 'foldery' && (
              <div className='flex w-full flex-col gap-3'>
                <h2 className='text-blue-700'>Moje foldery</h2>
                {folders.length === 0 && <p className='text-muted'>Brak folderów</p>}
                {folders.map((f) => (
                  <div key={f.id} className='flex flex-col gap-1 rounded-card bg-beige-200 p-4'>
                    <h3 className='truncate'>{f.name}</h3>
                    <p className='text-muted'>Notatek: {getFolderNotes(f.id).length}</p>
                  </div>
                ))}
              </div>
            )}
            {tab === 'robocze' && (
  <div className='flex w-full flex-col gap-3'>
    <h2 className='text-blue-700'>Wersje robocze</h2>
    {drafts.length === 0 && <p className='text-muted'>Brak wersji roboczych</p>}
    {drafts.map((d) => (
      <button
        key={d.id}
        type='button'
        onClick={() => onNavigate('EkranUdostepnieniaNotatki', d.id)}
        className='flex flex-col gap-1 rounded-card bg-beige-200 p-4 text-left'
      >
        <span className='truncate font-semibold'>{d.title || 'Bez tytułu'}</span>
        <span className='text-muted'>{d.category || 'Bez kategorii'}</span>
      </button>
    ))}
  </div>
)}
          </section>
        </div>
      </main>
    </div>
  )
}
