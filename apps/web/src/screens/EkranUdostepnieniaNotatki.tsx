import { Camera, ImagePlus } from 'lucide-react'
import { useRef, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Logo } from '../components/ui/Logo'
import { getNote } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranUdostepnieniaNotatki({
  selectedId,
  onNavigate,
}: ScreenProps) {
  const note = selectedId ? getNote(selectedId) : undefined
  const [title, setTitle] = useState(note?.title ?? '')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(note?.subject ?? '')
  const [preview, setPreview] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const cameraRef = useRef<HTMLInputElement>(null)

  const photo = preview ?? note?.imageUrl
  const goHome = () => onNavigate('EkranStronyGlownej')
  const [showLeave, setShowLeave] = useState(false)

const isDirty =
  title !== (note?.title ?? '') ||
  description !== '' ||
  category !== (note?.subject ?? '') ||
  preview !== null

function requestLeave() {
  if (isDirty) {
    setShowLeave(true)
  } else {
    goHome()
  }
}

function saveDraft() {
  // TODO: zapis wersji roboczej przez funkcję z api.ts, gdy będzie gotowa
  goHome()
}

  function handlePhoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) {
      return
    }
    if (preview) {
      URL.revokeObjectURL(preview)
    }
    setPreview(URL.createObjectURL(file))
  }

  if (selectedId && !note) {
    return (
      <div className='min-h-screen bg-beige-100 text-blue-700'>
        <main className='mx-auto flex max-w-app flex-col gap-6 p-8'>
          <Logo
            onClick={(e) => {
              e.preventDefault()
              goHome()
            }}
          />
          <p>Nie znaleziono notatki</p>
          <Button variant='secondary' className='w-fit' onClick={goHome}>
            Wróć
          </Button>
        </main>
      </div>
    )
  }

  return (
    <div className='min-h-screen bg-beige-100 font-accent text-blue-700'>
      <main className='mx-auto flex max-w-app flex-col gap-8 p-8'>
        <Logo
          onClick={(e) => {
            e.preventDefault()
            goHome()
          }}
        />
        <h1 className='text-header-1 font-normal'>
          {note ? 'Udostępnij notatkę' : 'Dodaj notatkę'}
        </h1>
        <div className='grid grid-cols-2 gap-8'>
          <div className='flex flex-col gap-4 rounded-card bg-blue-100 p-8'>
            <div className='relative aspect-square w-full overflow-hidden rounded-lg bg-blue-300'>
              {photo && (
                <img
                  src={photo}
                  alt={title || 'Zdjęcie notatki'}
                  className='size-full object-cover'
                />
              )}
              {!photo && (
                <div className='absolute inset-0 flex flex-col items-center justify-center gap-4'>
                  <Button onClick={() => fileRef.current?.click()}>
                    <ImagePlus className='size-5' />
                    Dodaj zdjęcie
                  </Button>
                  <Button
                    variant='secondary'
                    onClick={() => cameraRef.current?.click()}
                  >
                    <Camera className='size-5' />
                    Zrób skan
                  </Button>
                </div>
              )}
            </div>
            <input
              ref={fileRef}
              type='file'
              accept='image/*'
              aria-label='Wybierz zdjęcie notatki z urządzenia'
              className='hidden'
              onChange={handlePhoto}
            />
            <input
              ref={cameraRef}
              type='file'
              accept='image/*'
              capture='environment'
              aria-label='Zrób skan notatki aparatem'
              className='hidden'
              onChange={handlePhoto}
            />
                        <p className='line-clamp-2 w-fit rounded-full border border-blue-300 bg-beige-100 px-4 py-1 font-semibold'>
              {note?.title ?? (photo ? 'Zdjęcie dodane' : 'Brak zdjęcia')}
            </p>
            {photo && (
              <Button
                variant='secondary'
                className='w-fit'
                onClick={() => fileRef.current?.click()}
              >
                Zmień zdjęcie
              </Button>
            )}
          </div>

          <div className='flex flex-col gap-4'>
            <label htmlFor='title' className='font-semibold'>
              Tytuł publiczny
            </label>
            <input
              id='title'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className='h-10 rounded-full border border-blue-300 bg-blue-100 px-4 text-blue-700 shadow-card'
            />

            <label htmlFor='description' className='font-semibold'>
              Opis
            </label>
            <textarea
              id='description'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className='h-32 rounded-3xl border border-blue-300 bg-blue-100 p-4 text-blue-700 shadow-card'
            />

            <label htmlFor='category' className='font-semibold'>
              Kategoria
            </label>
            <input
              id='category'
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className='h-10 rounded-full border border-blue-300 bg-blue-100 px-4 text-blue-700 shadow-card'
            />

            <div className='flex gap-4'>
              <Button variant='secondary' onClick={goHome}>
                {note ? 'Udostępnij' : 'Dodaj'}
              </Button>
              <Button onClick={requestLeave}>Anuluj</Button>
            </div>
          </div>
        </div>
      </main>
      {showLeave && (
  <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/40 p-4'>
    <dialog
      open
      aria-labelledby='leave-title'
      className='static flex max-w-md flex-col gap-4 rounded-card bg-beige-100 p-8 text-blue-700'
    >
      <h2 id='leave-title' className='text-header-2'>
        Na pewno chcesz wyjść?
      </h2>
      <p>
        Masz niezapisane zmiany. Możesz zapisać notatkę jako wersję roboczą i
        wrócić do niej później.
      </p>
      <div className='flex flex-wrap gap-4'>
        <Button onClick={() => setShowLeave(false)}>Zostań</Button>
        <Button variant='secondary' onClick={saveDraft}>
          Zapisz jako wersję roboczą
        </Button>
        <Button variant='ghost' onClick={goHome}>
          Wyjdź bez zapisywania
        </Button>
      </div>
    </dialog>
  </div>
)}
    </div>
  )
}