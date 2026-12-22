import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/fraunces/400.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/anton/400.css'
import './styles/global.css'
import { Router } from 'wouter'
import App from './App'
import { ROUTER_BASE } from './asset'
import { reloadWhenChunksAreStale } from './staleChunks'
import { initTheme } from './theme'

reloadWhenChunksAreStale()
initTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router base={ROUTER_BASE}>
      <App />
    </Router>
  </StrictMode>,
)
