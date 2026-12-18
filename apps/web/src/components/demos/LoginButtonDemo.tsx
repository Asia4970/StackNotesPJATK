import { useState } from 'react'
import { EkranStronyGlownej } from '../../screens/EkranStronyGlownej'
import type { Screen } from '../../types'
import { LoginButton } from '../ui/LoginButton'

export function LoginButtonDemo() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (isLoggedIn) {
    return (
      <EkranStronyGlownej
        selectedId={null}
        onNavigate={(_screen: Screen, _id?: string): void => {
          throw new Error('Function not implemented.')
        }}
      />
    )
  }

  return (
    <div className='flex flex-wrap items-center gap-4'>
      <LoginButton onClick={() => setIsLoggedIn(true)} />
      <LoginButton label='Wyłączony' disabled />
    </div>
  )
}
