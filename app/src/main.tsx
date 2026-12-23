import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './postcard-pals.css'
import App from './App.tsx'

// Offer "Install this app" in More when the browser allows it.
addEventListener('beforeinstallprompt', e => { e.preventDefault(); window.__bip = e; dispatchEvent(new Event('bip-ready')) })

// Work offline, and say when a new version has arrived.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  const hadController = !!navigator.serviceWorker.controller
  let told = false
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !told) { told = true; dispatchEvent(new Event('app-updated')) } })
  addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').then(r => r.update()).catch(() => {}) })
}
// Ask the phone not to clear the app's saved data when space runs low.
navigator.storage?.persisted?.().then(p => p || navigator.storage.persist()).catch(() => {})

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
