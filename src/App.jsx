import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout.jsx'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Bases from './pages/Bases.jsx'
import BaseDetail from './pages/BaseDetail.jsx'
import Profile from './pages/Profile.jsx'
import About from './pages/About.jsx'
import Equipment from './pages/Equipment.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'
import ProtectedRoute from './components/routing/ProtectedRoute.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Home page renders the full landing image — no AppLayout navbar/footer */}
        <Route index element={<Home />} />

        <Route element={<AppLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/bases"
            element={
              <ProtectedRoute role="officer">
                <Bases />
              </ProtectedRoute>
            }
          />
          <Route
            path="/base/:baseId"
            element={
              <ProtectedRoute role="officer">
                <BaseDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute role="soldier">
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/equipment" element={<Equipment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
