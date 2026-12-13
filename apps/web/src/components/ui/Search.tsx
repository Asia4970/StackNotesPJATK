import { Search } from 'lucide-react'
import type { ComponentProps } from 'react'
import { useId } from 'react'

type SearchFieldProps = ComponentProps<'input'> & {
  label?: string
}

export function SearchField({ label = 'Szukaj', className = '', ...props }: SearchFieldProps) {
  const id = useId()
  return (
    <div className='relative'>
      <label htmlFor={id} className='sr-only'>
        {label}
      </label>
      <Search className='absolute left-4 top-1/2 size-6 -translate-y-1/2 text-primary' />
      <input
        id={id}
        type='search'
        placeholder='Szukaj'
        className={`h-11 w-full rounded-full bg-white pl-14 pr-4 text-body text-primary placeholder:text-primary focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-50 ${className}`}
        {...props}
      />
    </div>
  )
}
