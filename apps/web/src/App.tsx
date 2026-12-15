import { useState } from 'react'
import { EkranProfiluUzytkownika } from './screens/EkranProfiluUzytkownika'
import { EkranStronyGlownej } from './screens/EkranStronyGlownej'
import { EkranUdostepnieniaNotatki } from './screens/EkranUdostepnieniaNotatki'
import { EkranWyboruSzukanejNotatki } from './screens/EkranWyboruSzukanejNotatki'
import { GalleryScreen } from './screens/GalleryScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('EkranStronyGłównej')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  function navigate(next: Screen, id?: string) {
    setScreen(next)
    if (id) {
      setSelectedId(id)
    }
    window.scrollTo(0, 0)
  }

  const screenProps = { selectedId, onNavigate: navigate }

  return (
    <>
      {screen === 'EkranStronyGłównej' && <EkranStronyGlownej {...screenProps} />}
      {screen === 'EkranWyboruSzukanejNotatki' && <EkranWyboruSzukanejNotatki {...screenProps} />}
      {screen === 'EkranUdostępnieniaNotatki' && <EkranUdostepnieniaNotatki {...screenProps} />}
      {screen === 'EkranProfiluUżytkownika' && <EkranProfiluUzytkownika {...screenProps} />}
      {screen === 'gallery' && <GalleryScreen />}
    </>
  )
}

export default App
