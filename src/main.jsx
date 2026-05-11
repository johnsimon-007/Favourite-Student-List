import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles/style.css'
import StudentProvider from './context/StudentContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <StudentProvider>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StudentProvider>
)
