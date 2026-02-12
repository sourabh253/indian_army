import { Link } from 'react-router-dom'
import classNames from 'classnames'
import { useSoldiers } from '../../context/SoldierContext.jsx'

const BaseCard = ({ base }) => {
  const { getSoldiersByBase, getOperationalStrength } = useSoldiers()
  const soldiers = getSoldiersByBase(base.id)
  const readiness = getOperationalStrength(base.id)

  return (
    <Link
      to={`/base/${base.id}`}
      className="military-panel block rounded-xl border border-sand/25 p-5 transition hover:-translate-y-1 hover:border-saffron/60"
      style={{ borderTopColor: base.accent }}
    >
      <p className="text-xs uppercase tracking-[0.35em] text-sand/60">{base.city}</p>
      <h3 className="mt-2 font-display text-2xl">{base.name}</h3>
      <p className="mt-3 text-sm text-sand/70">{base.description}</p>
      <div className="mt-5 flex items-center justify-between text-sm">
        <div>
          <p className="text-xs text-sand/50">Active Soldiers</p>
          <p className="text-2xl font-display">{soldiers.length}</p>
        </div>
        <span
          className={classNames(
            'rounded-full border px-4 py-1 text-xs tracking-[0.35em]',
            readiness.tone ?? 'text-sand',
          )}
        >
          {readiness.label}
        </span>
      </div>
      <ul className="mt-4 space-y-1 text-xs text-sand/70">
        {base.highlights.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-saffron" />
            {item}
          </li>
        ))}
      </ul>
    </Link>
  )
}

export default BaseCard
