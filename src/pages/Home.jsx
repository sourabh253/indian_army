import { useNavigate } from 'react-router-dom'
import landing from '../assets/newLanding.jpg'

const Home = () => {
  const navigate = useNavigate()

  return (
    <div className="relative w-full">
      <img src={landing} alt="Indian Army landing" className="w-full h-auto block" />

      {/* Circular military navigation buttons over the image */}
      <div className="absolute inset-0 z-10">
        {/* HOME */}
        <button
          onClick={() => navigate('/')}
          aria-label="Home"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm"
          style={{ top: '4%', left: '8%', transform: 'translate(-50%, -40%)' }}
        >
          HOME
        </button>

        {/* ABOUT THE ARMY */}
        <button
          onClick={() => navigate('/about')}
          aria-label="About The Army"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm text-center"
          style={{ top: '4%', left: '26%', transform: 'translate(-70%, -40%)' }}
        >
          ABOUT THE ARMY
        </button>

        {/* BASES & PERSONNEL */}
        <button
          onClick={() => navigate('/bases')}
          aria-label="Bases and Personnel"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm text-center"
          style={{ top: '4%', left: '47%', transform: 'translate(-75%, -40%)' }}
        >
          BASES &amp; PERSONNEL
        </button>

        {/* EQUIPMENT */}
        <button
          onClick={() => navigate('/equipment')}
          aria-label="Equipment"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm"
          style={{ top: '4%', left: '66%', transform: 'translate(-50%, -50%)' }}
        >
          EQUIPMENT
        </button>

        {/* CONTACT */}
        <button
          onClick={() => navigate('/contact')}
          aria-label="Contact"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm"
          style={{ top: '4%', left: '82%', transform: 'translate(-50%, -50%)' }}
        >
          CONTACT
        </button>

        {/* LOGIN */}
        <button
          onClick={() => navigate('/login')}
          aria-label="Login"
          className="absolute flex items-center justify-center rounded-full bg-[#3f4a2f]/80 text-white px-6 py-4 border border-[#c2b280] backdrop-blur-sm hover:bg-[#556b2f] transition shadow-lg tracking-wider text-xs sm:text-sm"
          style={{ top: '4%', left: '93%', transform: 'translate(-50%, -50%)' }}
        >
          LOGIN
        </button>
      </div>
    </div>
  )
}

export default Home
