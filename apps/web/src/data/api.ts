import type { Folder, Note, User } from '../types'
import { folders } from './folders'
import { notes } from './notes'
import { currentUser } from './users'

export function getNotes(): Note[] {
  return notes
}

export function getSharedNotes(): Note[] {
  return notes.filter((n) => n.isShared)
}

export function getNote(id: string): Note | undefined {
  return notes.find((n) => n.id === id)
}

export function getFolders(): Folder[] {
  return folders
}

export function getFolderNotes(folderId: string): Note[] {
  const folder = folders.find((f) => f.id === folderId)
  if (!folder) {
    return []
  }
  return notes.filter((n) => folder.noteIds.includes(n.id))
}

export function getCurrentUser(): User {
  return currentUser
}
export type NoteDraft = {
  id: string
  title: string
  description: string
  category: string
}

function draftsKey(): string {
  return `note-drafts-${getCurrentUser().id}`
}

export function getNoteDrafts(): NoteDraft[] {
  try {
    const raw = localStorage.getItem(draftsKey())
    return raw ? (JSON.parse(raw) as NoteDraft[]) : []
  } catch {
    return []
  }
}

export function saveNoteDraft(draft: NoteDraft): void {
  try {
    const others = getNoteDrafts().filter((d) => d.id !== draft.id)
    localStorage.setItem(draftsKey(), JSON.stringify([draft, ...others]))
  } catch {
    // brak dostępu do pamięci przeglądarki
  }
}

export function deleteNoteDraft(id: string): void {
  try {
    const rest = getNoteDrafts().filter((d) => d.id !== id)
    localStorage.setItem(draftsKey(), JSON.stringify(rest))
  } catch {
    // brak dostępu do pamięci przeglądarki
  }
}