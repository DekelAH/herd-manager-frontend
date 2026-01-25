
import { Route, HashRouter as Router, Routes, Navigate } from 'react-router-dom'
import { UserMsg } from './components/UserMsg'
import { AppHeader } from './components/AppHeader'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Login } from './pages/Login'
import { Signup } from './pages/Signup'
import { Home } from './pages/Home'
import { Sheep } from './pages/Sheep'
import { SheepDetails } from './pages/SheepDetails'
import { Matching } from './pages/Matching'
import { About } from './pages/About'

function App() {

  return (

    <Router>
      <section className='main-app'>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected routes */}
          <Route path="/" element={<Navigate to="/statistics" replace />} />
          <Route path="/statistics" element={
            <ProtectedRoute>
              <>
                <AppHeader />
                <main className="container">
                  <Home />
                </main>
              </>
            </ProtectedRoute>
          } />
          <Route path="/sheep" element={
            <ProtectedRoute>
              <>
                <AppHeader />
                <main className="container">
                  <Sheep />
                </main>
              </>
            </ProtectedRoute>
          } />
          <Route path="/sheep/:id" element={
            <ProtectedRoute>
              <>
                <AppHeader />
                <main className="container">
                  <SheepDetails />
                </main>
              </>
            </ProtectedRoute>
          } />
          <Route path="/matching" element={
            <ProtectedRoute>
              <>
                <AppHeader />
                <main className="container">
                  <Matching />
                </main>
              </>
            </ProtectedRoute>
          } />
          <Route path="/about" element={
            <ProtectedRoute>
              <>
                <AppHeader />
                <main className="container">
                  <About />
                </main>
              </>
            </ProtectedRoute>
          } />
        </Routes>
        <UserMsg />
      </section>
    </Router>
  )
}

export default App
