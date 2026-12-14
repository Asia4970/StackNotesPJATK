import { Bookmark, Heart, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import type { Note } from '../types'

type NoteCardProps = {
  note: Note
  showBookmark?: boolean
  onSelect: (id: string) => void
  onSubjectSelect: (subject: string) => void
  onBookmark: (id: string) => void
  onCommentsSelect: (id: string) => void
}

const statButton =
  'pointer-events-auto flex items-center gap-1 rounded-lg px-1 transition hover:bg-blue-100 active:bg-blue-300 focus-visible:outline-2 focus-visible:outline-blue-700'

export function NoteCard({
  note,
  showBookmark = false,
  onSelect,
  onSubjectSelect,
  onBookmark,
  onCommentsSelect,
}: NoteCardProps) {
  const [liked, setLiked] = useState(false)
    const [saved, setSaved] = useState(false)
  const likes = note.likes + (liked ? 1 : 0)

  return (
    <article className='relative aspect-video w-full overflow-hidden rounded-2xl bg-white shadow-card'>
      <button
        type='button'
        onClick={() => onSelect(note.id)}
        className='absolute inset-0 flex items-center p-3 text-left transition hover:brightness-95 active:brightness-90'
      >
        {note.imageUrl ? (
          <img src={note.imageUrl} alt='' className='absolute inset-0 size-full object-cover' />
        ) : (
          <span className='line-clamp-2 font-accent text-header-3 text-black'>{note.title}</span>
        )}
      </button>

      <div className='pointer-events-none relative flex h-full flex-col justify-between p-3'>
        <div className='flex items-start justify-between gap-2'>
          <button
            type='button'
            onClick={() => onSubjectSelect(note.subject)}
            className='pointer-events-auto max-w-full truncate rounded-full border border-blue-300 bg-blue-100 px-6 text-tag text-blue-500 transition hover:bg-blue-300 hover:text-white active:bg-blue-500 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'
          >
            {note.subject}
          </button>
          {showBookmark && (
                      <button
              type='button'
              aria-label='Zapisz notatkę'
              aria-pressed={saved}
              onClick={() => {
                setSaved(!saved)
                onBookmark(note.id)
              }}
              className='pointer-events-auto shrink-0 rounded-full p-1 text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 focus-visible:outline-2 focus-visible:outline-blue-700'
            >
              <Bookmark className={`size-6 ${saved ? 'fill-blue-500' : ''}`} />
            </button>
          )}
        </div>

        <div className='flex w-fit items-center gap-2 rounded-lg bg-white/80 px-1 text-small text-blue-700'>
          <button
            type='button'
            aria-label='Polub'
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
            className={statButton}
          >
            <Heart className={`size-4 ${liked ? 'fill-blue-500 text-blue-500' : ''}`} />
            {likes}
          </button>
          <button
            type='button'
            aria-label='Pokaż komentarze'
            onClick={() => onCommentsSelect(note.id)}
            className={statButton}
          >
            <MessageCircle className='size-4' />
            {note.comments}
          </button>
        </div>
      </div>
    </article>
  )
}