import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
    <Toaster position="bottom-right" toastOptions={{ style: { background: '#2A2A2A', color: '#D4AF37', border: '1px solid #D4AF37' } }} />
  </React.StrictMode>,
)