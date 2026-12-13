import { SaveButtom } from '../ui/SaveButtom'

export function SaveButtomDemo() {
  return (
    <div className='flex flex-wrap items-center gap-4'>
      <SaveButtom />
      <SaveButtom saved />
      <SaveButtom disabled />
    </div>
  )
}
