import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { AdminDashboard } from './pages/AdminDashboard'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AdminDashboard />
  </React.StrictMode>
)
