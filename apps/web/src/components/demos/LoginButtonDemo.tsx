import { useState } from 'react'
import { EkranStronyGlownej } from '../../screens/EkranStronyGlownej'
import { LoginButton } from '../ui/LoginButton'
import type { Screen } from '../../types'

export function LoginButtonDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (isLoggedIn) {
    return <EkranStronyGlownej selectedId={null} onNavigate={function (screen: Screen, id?: string): void {
        throw new Error('Function not implemented.')
    } } />
  }

  return (
    <div className="flex flex-wrap items-center gap-4">
      <LoginButton onClick={() => setIsLoggedIn(true)} />
      <LoginButton label="Wyłączony" disabled />
    </div>
  )
}