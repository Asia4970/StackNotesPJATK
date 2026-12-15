import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { getNote } from '../data/api'
import type { ScreenProps } from '../types'

export function EkranUdostepnieniaNotatki({ selectedId, onNavigate }: ScreenProps) {
  const note = selectedId ? getNote(selectedId) : undefined
  const [title, setTitle] = useState(note?.title ?? '')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState(note?.subject ?? '')

  if (!note) {
    return (
      <main className='mx-auto flex min-h-screen max-w-app flex-col gap-6 bg-beige-100 p-8'>
        <p>Nie znaleziono notatki</p>
        <Button
          variant='secondary'
          className='w-fit'
          onClick={() => onNavigate('EkranStronyGlownej')}
        >
          Wróć
        </Button>
      </main>
    )
  }

  return (
    <div className='min-h-screen bg-beige-100'>
      <main className='mx-auto flex max-w-app flex-col gap-8 p-8'>
        <h1 className='text-h1'>Udostępnij notatkę</h1>
        <div className='grid grid-cols-2 gap-8'>
          <div className='flex flex-col gap-4 rounded-card bg-blue-100 p-8'>
            {note.imageUrl ? (
              <img
                src={note.imageUrl}
                alt={note.title}
                className='aspect-square w-full rounded-lg object-cover'
              />
            ) : (
              <div className='aspect-square w-full rounded-lg bg-blue-300' />
            )}
            <p className='line-clamp-2 font-semibold'>{note.title}</p>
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
              <Button variant='secondary' onClick={() => onNavigate('EkranStronyGlownej')}>
                Udostępnij
              </Button>
              <Button onClick={() => onNavigate('EkranStronyGlownej')}>Anuluj</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
