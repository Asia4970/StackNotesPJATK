import { Heart, MessageCircle, User } from 'lucide-react'
import type { Note } from '../types'
import { Tag } from './ui/Tag'

type NoteCardProps = {
  note: Note
  onSelect: (id: string) => void
}

export function NoteCard({ note, onSelect }: NoteCardProps) {
  return (
    <article className='flex flex-col gap-2'>
      <div className='relative block aspect-video w-full overflow-hidden rounded-lg bg-blue-300'>
        {note.imageUrl && (
          <img src={note.imageUrl} alt={note.title} className='size-full object-cover' />
        )}
        <div className='absolute left-2 top-2'>
          <Tag label={note.subject} disabled />
        </div>
      </div>
      <button
        type='button'
        onClick={() => onSelect(note.id)}
        className='line-clamp-2 text-left text-lg text-blue-500'
      >
        {note.title}
      </button>
      <p className='flex items-center gap-1 text-sm text-blue-500'>
        <User className='size-4' />
        {note.author}
      </p>
      <div className='flex gap-3 text-sm text-muted'>
        <span className='flex items-center gap-1'>
          <Heart className='size-4' />
          {note.likes}
        </span>
        <span className='flex items-center gap-1'>
          <MessageCircle className='size-4' />
          {note.comments}
        </span>
      </div>
      {note.editedAt && <p className='text-sm text-muted'>{note.editedAt}</p>}
    </article>
  )
}
