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
  email: string
}

export type Screen =
  | 'EkranProfiluUżytkownika'
  | 'EkranStronyGłównej'
  | 'EkranWyboruSzukanejNotatki'
  | 'EkranUdostępnieniaNotatki'
  | 'gallery'

export type ScreenProps = {
  selectedId: string | null
  onNavigate: (screen: Screen, id?: string) => void
}
