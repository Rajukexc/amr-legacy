import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initAnalytics } from './firebase.js'
import { initGoogleAds, trackPageView } from './utils/googleAds.js'

initAnalytics()
initGoogleAds()
trackPageView(window.location.pathname + window.location.search)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
