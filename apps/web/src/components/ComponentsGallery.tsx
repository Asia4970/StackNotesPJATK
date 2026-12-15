import { HomeButtonDemo } from './demos/HomeButtonDemo'
import { LogoDemo } from './demos/LogoDemo'
import { NoteCardDemo } from './demos/NoteCardDemo'
import { ProfileButtonDemo } from './demos/ProfileButtonDemo'
import { PrzedmiotNotatkiDemo } from './demos/PrzedmiotNotatkiDemo'
import { TematNotatkiDemo } from './demos/TematNotatkiDemo'

export function ComponentsGallery() {
  return (
    <section className='flex flex-col gap-8 p-8'>
      <h2>Logo</h2>
      <LogoDemo />

      <h2>TematNotatki</h2>
      <TematNotatkiDemo />

      <h2>NoteCard</h2>
      <NoteCardDemo />

      <h2>ProfilButton</h2>
      <ProfileButtonDemo />

      <h2>PrzedmiotNotatki</h2>
      <PrzedmiotNotatkiDemo />

      <h2>HomeButton</h2>
      <HomeButtonDemo />
    </section>
  )
}
