import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './context/AuthContext.jsx'
import { SoldierProvider } from './context/SoldierContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <SoldierProvider>
        <App />
      </SoldierProvider>
    </AuthProvider>
  </StrictMode>,
)
