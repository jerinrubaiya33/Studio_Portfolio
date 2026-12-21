import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './tv.css' // TV screens only; see the notes at the top of the file
import App from './App.jsx'
import { ThemeProvider } from './contexts/ThemeContext'
import { HelmetProvider } from 'react-helmet-async'

// Project pages ship with search tags written at build time (scripts/prerender.mjs).
// Remove them now: <Helmet> adds the same tags for the running page, so nothing is doubled.
document.head.querySelectorAll('[data-prerender]').forEach((el) => el.remove())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </ThemeProvider>
  </StrictMode>,
)
