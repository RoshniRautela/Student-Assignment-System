import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { AssignmentProvider } from './context/AssignmentContext.jsx'
import ErrorBoundary from './components/common/ErrorBoundary.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <AuthProvider>
        <AssignmentProvider>
          <App />
        </AssignmentProvider>
      </AuthProvider>
    </ErrorBoundary>
  </StrictMode>
)