import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const Signup = () => {
  const { signup } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'soldier' })
  const [error, setError] = useState(null)

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    try {
      const profile = signup(form)
      navigate(profile.role === 'officer' ? '/bases' : '/profile', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-[3fr_2fr]">
      <form
        onSubmit={handleSubmit}
        className="military-panel rounded-3xl border border-sand/30 p-8 space-y-6"
      >
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Commission request</p>
          <h1 className="font-display text-3xl">Create account</h1>
        </div>
        <label className="text-xs uppercase tracking-[0.35em] text-sand/60">
          Name
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-transparent px-3 py-2 text-base text-white focus:border-saffron/60 focus:outline-none"
            required
          />
        </label>
        <label className="text-xs uppercase tracking-[0.35em] text-sand/60">
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-transparent px-3 py-2 text-base text-white focus:border-saffron/60 focus:outline-none"
            required
          />
        </label>
        <label className="text-xs uppercase tracking-[0.35em] text-sand/60">
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-transparent px-3 py-2 text-base text-white focus:border-saffron/60 focus:outline-none"
            required
          />
        </label>
        <div className="flex gap-4 text-xs uppercase tracking-[0.35em] text-sand/60">
          {['officer', 'soldier'].map((role) => (
            <label key={role} className="flex items-center gap-2">
              <input
                type="radio"
                name="role"
                value={role}
                checked={form.role === role}
                onChange={updateField}
              />
              {role}
            </label>
          ))}
        </div>
        {error && <p className="text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          className="w-full rounded border border-saffron/70 bg-saffron/20 py-3 text-sm font-semibold uppercase tracking-[0.5em] text-saffron transition hover:bg-saffron/30"
        >
          Register
        </button>
        <p className="text-xs text-sand/60">
          Already listed? <Link to="/login" className="text-saffron">Login</Link>
        </p>
      </form>
      <div className="military-panel rounded-3xl border border-sand/30 p-8 text-sm text-sand/80">
        <p>
          Choose <strong>Head Officer</strong> role to access base dashboards. Choose <strong>Soldier</strong> to
          submit your personal deployment profile.
        </p>
      </div>
    </div>
  )
}

export default Signup
