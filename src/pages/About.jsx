const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2a10] via-[#0e100c] to-[#0e100c]">
      {/* Header Section */}
      <section className="relative w-full border-b-4 border-sand/40 bg-gradient-to-r from-[#2a3a20]/80 to-[#1a2a10]/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <h1 className="font-display text-5xl text-white tracking-widest uppercase">About The Army</h1>
            <p className="max-w-3xl text-base text-sand/80">
              Understanding India's Military Heritage and Service Excellence
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
          {/* Left Column: Main Content */}
          <div className="space-y-8">
            {/* Mission Statement */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-8">
              <h2 className="font-display text-3xl text-saffron tracking-widest uppercase mb-4">Our Mission</h2>
              <p className="text-sm text-sand/80 leading-relaxed mb-4">
                The Indian Army stands as the guardian of the nation's sovereignty and territorial integrity. With a proud heritage spanning centuries, our military personnel embody the core values of integrity, service, and excellence in every operation and peacekeeping mission.
              </p>
              <p className="text-sm text-sand/80 leading-relaxed">
                This personnel management system represents modern command and control infrastructure, enabling officers and soldiers to maintain real-time operational awareness across strategic bases spanning from Leh to Jodhpur.
              </p>
            </div>

            {/* History & Heritage */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-8">
              <h2 className="font-display text-2xl text-saffron tracking-widest uppercase mb-6">Heritage & Traditions</h2>
              <ul className="space-y-4 text-sm text-sand/80">
                <li className="flex gap-4">
                  <span className="text-saffron text-2xl flex-shrink-0">✦</span>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Leadership Excellence</h3>
                    <p>Commanding officers lead by example, ensuring discipline and tactical superiority across all operations.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-saffron text-2xl flex-shrink-0">✦</span>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Operational Readiness</h3>
                    <p>Personnel training and equipment maintenance ensure 24/7 vigilance protecting national borders.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-saffron text-2xl flex-shrink-0">✦</span>
                  <div>
                    <h3 className="font-semibold text-white mb-1">Courage & Sacrifice</h3>
                    <p>Every soldier showcases valor and commitment to the nation's security and international peace missions.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* System Overview */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-8">
              <h2 className="font-display text-2xl text-saffron tracking-widest uppercase mb-6">Personnel Management System</h2>
              <p className="text-sm text-sand/80 mb-6">
                This web application provides a unified command interface for managing personnel across seven strategic garrisons without exposing sensitive backend infrastructure. All data remains secure within the browser environment.
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="bg-dark-olive/30 border border-sand/20 rounded p-4">
                  <h4 className="font-semibold text-sand mb-2">Officer Dashboard</h4>
                  <ul className="text-xs text-sand/70 space-y-1">
                    <li>✓ Real-time strength metrics</li>
                    <li>✓ Rank distribution analytics</li>
                    <li>✓ Equipment inventory tracking</li>
                    <li>✓ Base-wise operational status</li>
                  </ul>
                </div>
                <div className="bg-dark-olive/30 border border-sand/20 rounded p-4">
                  <h4 className="font-semibold text-sand mb-2">Soldier Portal</h4>
                  <ul className="text-xs text-sand/70 space-y-1">
                    <li>✓ Profile registration</li>
                    <li>✓ Service history tracking</li>
                    <li>✓ Base assignment</li>
                    <li>✓ Specialization record</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-8">
              <h2 className="font-display text-2xl text-saffron tracking-widest uppercase mb-6">Core Values</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">🎖️</span>
                    <h3 className="font-semibold text-sand">Integrity</h3>
                  </div>
                  <p className="text-sm text-sand/70">Honesty and moral uprightness in all military operations and personal conduct.</p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">🎯</span>
                    <h3 className="font-semibold text-sand">Service</h3>
                  </div>
                  <p className="text-sm text-sand/70">Unwavering commitment to the nation and its citizens above personal interests.</p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">⚔️</span>
                    <h3 className="font-semibold text-sand">Excellence</h3>
                  </div>
                  <p className="text-sm text-sand/70">Pursuit of highest standards in training, equipment, and operational effectiveness.</p>
                </div>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">🛡️</span>
                    <h3 className="font-semibold text-sand">Courage</h3>
                  </div>
                  <p className="text-sm text-sand/70">Physical and moral bravery in the face of adversity and danger.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Info */}
          <div className="space-y-6 h-fit sticky top-24">
            {/* Quick Stats */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-6">
              <h3 className="font-display text-lg text-saffron uppercase tracking-widest mb-4">System Stats</h3>
              <div className="space-y-4 text-xs">
                <div>
                  <p className="text-sand/60 uppercase tracking-widest mb-1">Strategic Bases</p>
                  <p className="font-display text-3xl text-saffron">7</p>
                </div>
                <div className="border-t border-sand/20 pt-4">
                  <p className="text-sand/60 uppercase tracking-widest mb-1">Personnel Types</p>
                  <p className="font-display text-3xl text-saffron">2</p>
                </div>
                <div className="border-t border-sand/20 pt-4">
                  <p className="text-sand/60 uppercase tracking-widest mb-1">Equipment Types</p>
                  <p className="font-display text-3xl text-saffron">6+</p>
                </div>
              </div>
            </div>

            {/* Tech Stack */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-6">
              <h3 className="font-display text-lg text-saffron uppercase tracking-widest mb-4">Technology</h3>
              <ul className="space-y-2 text-xs text-sand/80">
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> React 19
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> Vite 7
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> TailwindCSS 3.4
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> React Router v6
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> Context API
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-saffron">▸</span> LocalStorage
                </li>
              </ul>
            </div>

            {/* Key Features */}
            <div className="military-panel rounded-lg border-2 border-sand/30 p-6">
              <h3 className="font-display text-lg text-saffron uppercase tracking-widest mb-4">Features</h3>
              <ul className="space-y-2 text-xs text-sand/80">
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Real-time dashboard</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Role-based access</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Equipment tracking</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Analytics dashboard</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Local data persistence</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-green-400">✓</span>
                  <span>Secure authentication</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Spacer */}
      <div className="h-8" />
    </div>
  )
}

export default About
