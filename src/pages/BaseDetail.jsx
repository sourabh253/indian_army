import { Link, useParams } from 'react-router-dom'
import BaseSummary from '../components/base/BaseSummary.jsx'
import EquipmentSection from '../components/base/EquipmentSection.jsx'
import RankDistribution from '../components/base/RankDistribution.jsx'
import SoldierTable from '../components/base/SoldierTable.jsx'
import { BASE_LOOKUP } from '../constants/bases.js'
import { useSoldiers } from '../context/SoldierContext.jsx'

const BaseDetail = () => {
  const { baseId } = useParams()
  const base = BASE_LOOKUP[baseId]
  const { getSoldiersByBase, getRankDistribution, getOperationalStrength, getEquipmentByBase } =
    useSoldiers()

  if (!base) {
    return (
      <div className="military-panel rounded-2xl border border-red-400/40 p-6 text-sand/70">
        Base not found. <Link to="/bases" className="text-saffron">Return to list</Link>
      </div>
    )
  }

  const soldiers = [...getSoldiersByBase(baseId)].sort(
    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  )
  const distribution = getRankDistribution(baseId)
  const readiness = getOperationalStrength(baseId)
  const equipment = getEquipmentByBase(baseId)

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <Link to="/bases" className="text-xs uppercase tracking-[0.4em] text-saffron">
          ← Back to bases
        </Link>
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Live dashboard</p>
      </div>
      <BaseSummary base={base} totalSoldiers={soldiers.length} readiness={readiness} />
      <EquipmentSection equipment={equipment} />
      <div className="grid gap-6 md:grid-cols-2">
        <RankDistribution distribution={distribution} total={soldiers.length || 1} />
        <div className="military-panel rounded-2xl border border-sand/30 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Key stats</p>
          <div className="mt-4 grid gap-4 text-sm text-sand/80">
            <div>
              <p className="text-xs text-sand/50">Rank groups</p>
              <p className="text-2xl font-display">{Object.values(distribution).filter(Boolean).length}</p>
            </div>
            <div>
              <p className="text-xs text-sand/50">Latest update</p>
              <p className="text-lg font-display">
                {soldiers[0]?.updatedAt
                  ? new Date(soldiers[0].updatedAt).toLocaleString('en-IN')
                  : 'Awaiting entries'}
              </p>
            </div>
            <div>
              <p className="text-xs text-sand/50">Status note</p>
              <p>{readiness.emphasis}</p>
            </div>
          </div>
        </div>
      </div>
      <SoldierTable soldiers={soldiers} />
    </div>
  )
}

export default BaseDetail
