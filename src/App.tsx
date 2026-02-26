import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './contexts/AuthContext'

import Layout from './components/Layout'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Conn from './pages/Conn'
import Profile from './pages/Profile'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/auth" element={<Auth />} />

            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/conn" element={<Conn />} />
              <Route path="/profile" element={<Profile />} />
              {/* Placeholders for others */}
              <Route path="/messages" element={<div className="p-4">Messages (Coming Soon)</div>} />
              <Route path="/events" element={<div className="p-4">Events (Coming Soon)</div>} />
              <Route path="/talents" element={<div className="p-4">Talents (Coming Soon)</div>} />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  )
}

export default App
