import { Heart, MessageCircle, User } from 'lucide-react'
import { useState } from 'react'
import type { Note } from '../types'
import { Tag } from './ui/Tag'

type SearchResultCardProps = {
  note: Note
  onSelect: (id: string) => void
  onSubjectSelect: (subject: string) => void
  onAuthorSelect: (author: string) => void
  onCommentsSelect: (id: string) => void
}

const smallButton =
  'flex items-center gap-1 rounded-lg px-1 text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'

export function SearchResultCard({
  note,
  onSelect,
  onSubjectSelect,
  onAuthorSelect,
  onCommentsSelect,
}: SearchResultCardProps) {
  const [liked, setLiked] = useState(false)
  const likes = note.likes + (liked ? 1 : 0)

  return (
    <article className='flex flex-col gap-2'>
      <div className='relative aspect-video w-full overflow-hidden rounded-button bg-white shadow-card'>
        <button
          type='button'
          aria-label={`Otwórz notatkę ${note.title}`}
          onClick={() => onSelect(note.id)}
          className='absolute inset-0 transition hover:brightness-95 active:brightness-90'
        >
          {note.imageUrl && <img src={note.imageUrl} alt='' className='size-full object-cover' />}
        </button>
        <span className='absolute left-3 top-3'>
          <Tag label={note.subject} onClick={() => onSubjectSelect(note.subject)} />
        </span>
      </div>

      <button
        type='button'
        onClick={() => onSelect(note.id)}
        className='line-clamp-2 rounded-lg text-left font-sans text-note-title-small text-blue-700 transition hover:underline active:text-blue-500 focus-visible:outline-2 focus-visible:outline-blue-700'
      >
        {note.title}
      </button>

      <button
        type='button'
        onClick={() => onAuthorSelect(note.author)}
        className={`${smallButton} w-fit max-w-full text-user-name-small`}
      >
        <User className='size-5 shrink-0' />
        <span className='truncate'>• {note.author}</span>
      </button>

      <div className='flex items-center gap-2 text-small'>
        <button
          type='button'
          aria-label='Polub'
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
          className={smallButton}
        >
          <Heart className={`size-4 ${liked ? 'fill-blue-500' : ''}`} />
          {likes}
        </button>
        <button
          type='button'
          aria-label='Pokaż komentarze'
          onClick={() => onCommentsSelect(note.id)}
          className={smallButton}
        >
          <MessageCircle className='size-4' />
          {note.comments}
        </button>
      </div>
    </article>
  )
}
