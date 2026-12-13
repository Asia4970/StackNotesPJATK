import { SearchField } from '../ui/Search'

export function SearchFieldDemo() {
  return (
    <div className='flex flex-col gap-4'>
      <SearchField />
      <SearchField disabled />
    </div>
  )
}
