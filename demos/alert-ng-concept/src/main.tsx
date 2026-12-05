import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import '@fontsource/instrument-serif'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/dm-sans'
import '@fontsource/space-mono'
import '@fontsource/space-mono/700.css'
import './styles.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
