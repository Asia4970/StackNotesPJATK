import { Tag } from '../ui/Tag'

export function PrzedmiotNotatkiDemo() {
  return (
    <section className='flex flex-col gap-4'>
      <h2>Przedmiot notatki</h2>
      <p>Default / Hover</p>
      <Tag label='NEUROBIOLOGIA' />
      <p>Disabled</p>
      <Tag label='NEUROBIOLOGIA' disabled />
    </section>
  )
}
