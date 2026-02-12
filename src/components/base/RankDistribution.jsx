const RankDistribution = ({ distribution, total }) => {
  const ranks = Object.entries(distribution).filter(([, count]) => count > 0)

  if (!ranks.length) {
    return (
      <div className="military-panel rounded-xl border border-sand/30 p-6 text-sm text-sand/70">
        No rank data recorded yet.
      </div>
    )
  }

  return (
    <section className="military-panel rounded-2xl border border-sand/30 p-6">
      <header className="flex items-baseline justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Rank readiness</p>
          <h2 className="font-display text-2xl">Distribution</h2>
        </div>
        <span className="text-xs text-sand/60">Total ranks tracked: {ranks.length}</span>
      </header>
      <div className="mt-5 space-y-3">
        {ranks.map(([rank, count]) => {
          const weight = Math.round((count / total) * 100)
          return (
            <div key={rank}>
              <div className="flex items-center justify-between text-sm">
                <p className="font-medium">{rank}</p>
                <span className="text-sand/70">{count}</span>
              </div>
              <div className="mt-1 h-2 rounded-full bg-gunmetal">
                <div
                  className="h-full rounded-full bg-saffron"
                  style={{ width: `${Math.max(weight, 6)}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RankDistribution
