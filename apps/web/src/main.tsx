import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/inter' // import fontu z https://fontsource.org
import '@fontsource-variable/roboto-mono'
import '@fontsource-variable/afacad'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('Brak elementu #root w index.html')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
