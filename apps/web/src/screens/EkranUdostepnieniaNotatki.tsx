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
      <main className='mx-auto flex max-w-7xl flex-col gap-6 p-8'>
        <p>Nie znaleziono notatki</p>
        <Button variant='secondary' onClick={() => onNavigate('EkranStronyGlownej')}>
          Wróć
        </Button>
      </main>
    )
  }

  return (
    <main className='mx-auto flex max-w-7xl flex-col gap-6 p-8'>
      <h1>Udostępnij notatkę</h1>
      <div className='grid grid-cols-2 gap-8'>
        <div className='flex flex-col gap-4 rounded-card bg-surface p-6'>
          {note.imageUrl ? (
            <img
              src={note.imageUrl}
              alt={note.title}
              className='aspect-square w-full rounded-lg object-cover'
            />
          ) : (
            <div className='aspect-square w-full rounded-lg bg-background' />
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
            className='h-10 rounded-lg border border-border bg-surface px-3'
          />

          <label htmlFor='description' className='font-semibold'>
            Opis
          </label>
          <textarea
            id='description'
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className='h-32 rounded-lg border border-border bg-surface p-3'
          />

          <label htmlFor='category' className='font-semibold'>
            Kategoria
          </label>
          <input
            id='category'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className='h-10 rounded-lg border border-border bg-surface px-3'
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
  )
}
