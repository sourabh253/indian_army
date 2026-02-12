import { Outlet } from 'react-router-dom'
import Footer from './Footer.jsx'

const AppLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-charcoal text-white">
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default AppLayout
