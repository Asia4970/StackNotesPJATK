import { X } from 'lucide-react'
import { useEffect } from 'react'

type ImageViewerProps = {
  src: string
  alt: string
  onClose: () => void
}

export function ImageViewer({ src, alt, onClose }: ImageViewerProps) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={alt}
      className='fixed inset-0 z-20 flex items-center justify-center bg-black/80 p-8'
    >
      <button
        type='button'
        aria-label='Zamknij podgląd'
        onClick={onClose}
        className='absolute inset-0 cursor-zoom-out'
      />
      <img
        src={src}
        alt={alt}
        className='relative max-h-full max-w-full rounded-small object-contain shadow-card'
      />
      <button
        type='button'
        aria-label='Zamknij'
        onClick={onClose}
        className='absolute right-6 top-6 rounded-full bg-white p-2 text-blue-700 transition hover:bg-blue-100 active:bg-blue-300 focus-visible:outline-2 focus-visible:outline-blue-700'
      >
        <X className='size-7' />
      </button>
    </div>
  )
}
