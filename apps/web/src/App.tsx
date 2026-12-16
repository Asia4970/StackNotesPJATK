import { useState } from 'react'
import { EkranMoichNotatek } from './screens/EkranMoichNotatek'
import { EkranPodgladuNotatki } from './screens/EkranPodgladuNotatki'
import { EkranProfiluUzytkownika } from './screens/EkranProfiluUzytkownika'
import { EkranStronyGlownej } from './screens/EkranStronyGlownej'
import { EkranUdostepnieniaNotatki } from './screens/EkranUdostepnieniaNotatki'
import { EkranWyboruSzukanejNotatki } from './screens/EkranWyboruSzukanejNotatki'
import { GalleryScreen } from './screens/GalleryScreen'
import type { Screen } from './types'

function App() {
  const [screen, setScreen] = useState<Screen>('EkranStronyGlownej')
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
      {screen === 'EkranStronyGlownej' && <EkranStronyGlownej {...screenProps} />}
      {screen === 'EkranWyboruSzukanejNotatki' && <EkranWyboruSzukanejNotatki {...screenProps} />}
      {screen === 'EkranPodgladuNotatki' && <EkranPodgladuNotatki {...screenProps} />}
      {screen === 'EkranUdostepnieniaNotatki' && <EkranUdostepnieniaNotatki {...screenProps} />}
      {screen === 'EkranProfiluUzytkownika' && <EkranProfiluUzytkownika {...screenProps} />}
      {screen === 'EkranMoichNotatek' && <EkranMoichNotatek {...screenProps} />}
      {screen === 'gallery' && <GalleryScreen />}
    </>
  )
}

export default App
