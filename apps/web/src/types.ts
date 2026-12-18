export type Note = {
  id: string
  title: string
  subject: string
  topic: string
  author: string
  likes: number
  comments: number
  isShared: boolean
  imageUrl?: string
  editedAt?: string
  semester?: number
  date?: string
  description?: string
}

export type Folder = {
  id: string
  name: string
  noteIds: string[]
}

export type User = {
  id: string
  firstName: string
  lastName: string
  fieldOfStudy: string
  email: string
}

export type Screen =
  | 'EkranProfiluUzytkownika'
  | 'EkranStronyGlownej'
  | 'EkranWyboruSzukanejNotatki'
  | 'EkranUdostepnieniaNotatki'
  | 'EkranMoichNotatek'
  | 'EkranPodgladuNotatki'
  | 'gallery'

export type ScreenProps = {
  selectedId: string | null
  onNavigate: (screen: Screen, id?: string) => void
}