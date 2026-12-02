import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Wake the free-tier API (cold start ~90s) while the user is still looking at the page.
fetch(`${import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'}/api/products?size=1`).catch(() => {});
