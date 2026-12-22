import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import TipsPage from './tips/TipsPage.jsx'
import LanguageProvider from './i18n/LanguageProvider'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LanguageProvider>
      <TipsPage />
    </LanguageProvider>
  </StrictMode>,
)
