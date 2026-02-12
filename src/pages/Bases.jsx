import BaseCard from '../components/cards/BaseCard.jsx'
import { BASES } from '../constants/bases.js'

const Bases = () => {
  return (
    <div className="space-y-8">
      <header className="military-panel rounded-3xl border border-sand/30 p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Officer view</p>
        <h1 className="font-display text-3xl">Army Bases</h1>
        <p className="mt-2 text-sm text-sand/70">
          Tap a base to inspect strength, rank mix, and detailed soldier roster derived from the live store.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2">
        {BASES.map((base) => (
          <BaseCard key={base.id} base={base} />
        ))}
      </div>
    </div>
  )
}

export default Bases
