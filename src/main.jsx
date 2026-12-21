import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'

// Render synchronously so the sections exist before the browser looks for the
// #section in the URL, as they did when the page was static HTML. Otherwise
// links such as /Open-Farming/#contact open at the top of the page.
const root = createRoot(document.getElementById('root'))
flushSync(() => {
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
