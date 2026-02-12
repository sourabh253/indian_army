import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="military-panel rounded-3xl border border-red-400/40 p-8 text-center">
      <p className="text-xs uppercase tracking-[0.5em] text-sand/60">Signal lost</p>
      <h1 className="mt-4 font-display text-4xl">404</h1>
      <p className="mt-2 text-sm text-sand/70">Route not mapped in this demo grid.</p>
      <Link to="/" className="mt-6 inline-block text-xs uppercase tracking-[0.4em] text-saffron">
        Return to HQ
      </Link>
    </div>
  )
}

export default NotFound
