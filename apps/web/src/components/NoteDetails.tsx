import { Heart, MessageCircle, User } from 'lucide-react'
import { useState } from 'react'
import type { Note } from '../types'
import { ImageViewer } from './ImageViewer'
import { ShareDialog } from './ShareDialog'
import { SaveButtom } from './ui/SaveButtom'
import { ShareButton } from './ui/ShareButton'
import { Tag } from './ui/Tag'

type NoteDetailsProps = {
  note: Note
  onSubjectSelect: (subject: string) => void
  onTopicSelect: (topic: string) => void
  onAuthorSelect: (author: string) => void
  onCommentsSelect: (id: string) => void
  onSave: (id: string) => void
  onShare: (id: string, option: string) => void
}

const statButton =
  'flex items-center gap-2 rounded-small px-2 text-blue-500 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'

export function NoteDetails({
  note,
  onSubjectSelect,
  onTopicSelect,
  onAuthorSelect,
  onCommentsSelect,
  onSave,
  onShare,
}: NoteDetailsProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [imageOpen, setImageOpen] = useState(false)
  const likes = note.likes + (liked ? 1 : 0)

  return (
    <article className='mx-auto flex w-full max-w-app flex-col gap-10'>
      <div className='flex items-center gap-16'>
        {note.imageUrl ? (
          <button
            type='button'
            aria-label='Powiększ notatkę'
            onClick={() => setImageOpen(true)}
            className='aspect-3/4 w-110 shrink-0 cursor-zoom-in overflow-hidden rounded-small bg-white shadow-card transition hover:brightness-95 active:brightness-90 focus-visible:outline-2 focus-visible:outline-blue-700'
          >
            <img src={note.imageUrl} alt={note.title} className='size-full object-cover' />
          </button>
        ) : (
          <div className='aspect-3/4 w-110 shrink-0 rounded-small bg-white p-6 shadow-card'>
            <p className='font-accent text-header-2 text-muted'>Brak podglądu notatki</p>
          </div>
        )}

        <div className='flex min-w-0 flex-1 flex-col gap-10 font-accent text-blue-700'>
          <div>
            <Tag label={note.subject} size='lg' onClick={() => onSubjectSelect(note.subject)} />
          </div>

          <h1 className='text-h1 font-normal'>{note.title}</h1>

          <div className='flex flex-wrap items-center gap-x-12 gap-y-2 text-header-1 font-normal'>
            <button
              type='button'
              onClick={() => onAuthorSelect(note.author)}
              className='flex min-w-0 items-center gap-3 rounded-small px-1 transition hover:bg-blue-100 active:bg-blue-300 active:text-white focus-visible:outline-2 focus-visible:outline-blue-700'
            >
              <User className='size-9 shrink-0' />
              <span className='truncate'>{note.author}</span>
            </button>
            {note.semester > 0 && <span>• &nbsp; {note.semester} semestr</span>}
            <span>• &nbsp; {note.date}</span>
          </div>

          {note.description ? (
            <p className='text-save'>{note.description}</p>
          ) : (
            <p className='text-save text-muted'>Brak opisu</p>
          )}

          {note.topics.length > 0 && (
            <div className='flex flex-wrap gap-x-12 gap-y-4'>
              {note.topics.map((topic) => (
                <Tag key={topic} label={topic} size='lg' onClick={() => onTopicSelect(topic)} />
              ))}
            </div>
          )}
        </div>
      </div>

      <hr className='border-blue-500' />

      <div className='flex items-center gap-6 px-6'>
        <button
          type='button'
          aria-label='Polub'
          aria-pressed={liked}
          onClick={() => setLiked(!liked)}
          className={`${statButton} text-save`}
        >
          <Heart className={`size-10 ${liked ? 'fill-blue-500' : ''}`} />
          {likes}
        </button>
        <button
          type='button'
          aria-label='Pokaż komentarze'
          onClick={() => onCommentsSelect(note.id)}
          className={`${statButton} text-save`}
        >
          <MessageCircle className='size-10' />
          {note.comments}
        </button>

        <div className='ml-auto flex items-center gap-16'>
          <SaveButtom
            saved={saved}
            onClick={() => {
              setSaved(!saved)
              onSave(note.id)
            }}
          />
          <ShareButton onClick={() => setShareOpen(true)} />
        </div>
      </div>

      {imageOpen && note.imageUrl && (
        <ImageViewer src={note.imageUrl} alt={note.title} onClose={() => setImageOpen(false)} />
      )}

      {shareOpen && (
        <ShareDialog
          onClose={() => setShareOpen(false)}
          onSelect={(option) => {
            onShare(note.id, option)
            setShareOpen(false)
          }}
        />
      )}
    </article>
  )
}
