import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from './Context/AuthContext'
import InstructorContext from './Context/InstructorContext'
import StudentContext from './Context/StudentContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthContext>
        <InstructorContext>
          <StudentContext>
            <App />
          </StudentContext>
        </InstructorContext>
      </AuthContext>
    </BrowserRouter>
  </StrictMode>,
)
