import { useEffect, useState } from 'react'
import { BASES } from '../../constants/bases.js'
import { RANKS, REGIMENTS, SERVICE_YEARS } from '../../constants/options.js'
import { useAuth } from '../../context/AuthContext.jsx'
import { useSoldiers } from '../../context/SoldierContext.jsx'

const defaultState = {
  name: '',
  rank: RANKS[0],
  regiment: REGIMENTS[0],
  baseId: BASES[0].id,
  years: 0,
}

const ProfileForm = () => {
  const { user } = useAuth()
  const { registerSoldier, getSoldierByOwner } = useSoldiers()
  const existing = getSoldierByOwner(user.email)
  const [form, setForm] = useState({ ...defaultState, name: user.name })
  const [status, setStatus] = useState(null)

  useEffect(() => {
    if (existing) {
      setForm({
        name: existing.name,
        rank: existing.rank,
        regiment: existing.regiment,
        baseId: existing.baseId,
        years: existing.years,
      })
    }
  }, [existing])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: name === 'years' ? Number(value) : value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    registerSoldier({
      ...(existing ? existing : {}),
      ...form,
      ownerId: user.email,
    })
    setStatus('Profile saved and synchronized with command grid.')
  }

  return (
    <form onSubmit={handleSubmit} className="military-panel rounded-2xl border border-sand/30 p-6 space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Soldier profile</p>
        <h2 className="font-display text-2xl">Operational Details</h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-xs uppercase tracking-[0.3em] text-sand/60">
          Name
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-transparent px-3 py-2 text-base text-white focus:border-saffron/60 focus:outline-none"
            required
          />
        </label>
        <label className="text-xs uppercase tracking-[0.3em] text-sand/60">
          Rank
          <select
            name="rank"
            value={form.rank}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-dark-olive/40 px-3 py-2 text-white"
          >
            {RANKS.map((rank) => (
              <option key={rank} value={rank}>
                {rank}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs uppercase tracking-[0.3em] text-sand/60">
          Regiment
          <select
            name="regiment"
            value={form.regiment}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-dark-olive/40 px-3 py-2 text-white"
          >
            {REGIMENTS.map((regiment) => (
              <option key={regiment} value={regiment}>
                {regiment}
              </option>
            ))}
          </select>
        </label>
        <label className="text-xs uppercase tracking-[0.3em] text-sand/60">
          Years of Service
          <select
            name="years"
            value={form.years}
            onChange={updateField}
            className="mt-2 w-full rounded border border-sand/30 bg-dark-olive/40 px-3 py-2 text-white"
          >
            {SERVICE_YEARS.map((years) => (
              <option key={years} value={years}>
                {years}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="text-xs uppercase tracking-[0.3em] text-sand/60">
        Current Base
        <select
          name="baseId"
          value={form.baseId}
          onChange={updateField}
          className="mt-2 w-full rounded border border-sand/30 bg-dark-olive/40 px-3 py-2 text-white"
        >
          {BASES.map((base) => (
            <option key={base.id} value={base.id}>
              {base.name}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="w-full rounded border border-saffron/70 bg-saffron/20 py-3 text-sm font-semibold uppercase tracking-[0.5em] text-saffron transition hover:bg-saffron/30"
      >
        {existing ? 'Update Deployment' : 'Register Soldier'}
      </button>

      {status && <p className="text-xs text-sand/70">{status}</p>}
    </form>
  )
}

export default ProfileForm
