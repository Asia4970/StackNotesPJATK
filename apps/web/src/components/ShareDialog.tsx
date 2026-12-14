import type { LucideIcon } from 'lucide-react'
import { ChevronRight, Link, Mail, MessageCircle, QrCode, Users, X } from 'lucide-react'

type ShareOption = 'link' | 'student' | 'email' | 'messenger' | 'qr'

type ShareDialogProps = {
  onSelect: (option: ShareOption) => void
  onClose: () => void
}

const options: { id: ShareOption; label: string; icon: LucideIcon }[] = [
  { id: 'link', label: 'Kopiuj link', icon: Link },
  { id: 'student', label: 'Udostępnij innemu studentowi', icon: Users },
  { id: 'email', label: 'Wyślij e-mailem', icon: Mail },
  { id: 'messenger', label: 'Udostępnij przez Messenger', icon: MessageCircle },
  { id: 'qr', label: 'Wygeneruj kod QR', icon: QrCode },
]

export function ShareDialog({ onSelect, onClose }: ShareDialogProps) {
  return (
    <div className='fixed inset-0 z-10 flex items-center justify-center bg-black/30'>
      <div
        role='dialog'
        aria-modal='true'
        aria-labelledby='share-title'
        className='flex w-full max-w-md flex-col gap-4 rounded-button bg-beige-100 p-6 shadow-card'
      >
        <div className='flex items-center justify-between'>
          <h2 id='share-title' className='text-header-3 text-black'>
            Udostępnij notatkę
          </h2>
          <button
            type='button'
            aria-label='Zamknij'
            onClick={onClose}
            className='rounded-full p-1 text-black transition hover:bg-beige-200 active:bg-beige-250 focus-visible:outline-2 focus-visible:outline-blue-700'
          >
            <X className='size-6' />
          </button>
        </div>

        <p className='text-body text-muted'>Wybierz sposób udostępnienia notatki.</p>

        {options.map((o) => {
          const Icon = o.icon
          return (
            <button
              key={o.id}
              type='button'
              onClick={() => onSelect(o.id)}
              className='flex items-center gap-3 rounded-button bg-blue-100 px-6 py-5 text-left text-header-3 font-normal text-black transition hover:bg-tag-hover active:bg-blue-200 focus-visible:outline-2 focus-visible:outline-blue-700'
            >
              <Icon className='size-5 shrink-0 text-blue-700' />
              <span className='flex-1'>{o.label}</span>
              <ChevronRight className='size-5 shrink-0 text-blue-700' />
            </button>
          )
        })}
      </div>
    </div>
  )
}
