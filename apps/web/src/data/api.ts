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
