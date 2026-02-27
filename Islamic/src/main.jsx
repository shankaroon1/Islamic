// Import React StrictMode
import { StrictMode } from 'react'

// Import React DOM createRoot
import { createRoot } from 'react-dom/client'

// Import global CSS
import './index.css'

// Import main App component
import App from './App.jsx'

// Connect React to HTML div with id="root"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)