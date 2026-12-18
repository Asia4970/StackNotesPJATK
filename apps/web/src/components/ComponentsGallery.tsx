import { AppHeaderDemo } from './demos/AppHeaderDemo'
import { HomeButtonDemo } from './demos/HomeButtonDemo'
import { HomeNoteCardDemo } from './demos/HomeNoteCardDemo'
import { LogoDemo } from './demos/LogoDemo'
import { NoteCardDemo } from './demos/NoteCardDemo'
import { NoteDetailsDemo } from './demos/NoteDetailsDemo'
import { ProfileButtonDemo } from './demos/ProfileButtonDemo'
import { PrzedmiotNotatkiDemo } from './demos/PrzedmiotNotatkiDemo'
import { SearchResultCardDemo } from './demos/SearchResultCardDemo'
import { SidebarDemo } from './demos/SidebarDemo'
import { TematNotatkiDemo } from './demos/TematNotatkiDemo'
import { TopBarDemo } from './demos/TopBarDemo'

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

      <h2>Sidebar</h2>
      <SidebarDemo />

      <h2>TopBar</h2>
      <TopBarDemo />

      <h2>HomeNoteCard</h2>
      <HomeNoteCardDemo />

      <h2>AppHeader</h2>
      <AppHeaderDemo />

      <h2>SearchResultCard</h2>
      <SearchResultCardDemo />

      <h2>NoteDetails</h2>
      <NoteDetailsDemo />
    </section>
  )
}
