const BaseSummary = ({ base, totalSoldiers, readiness }) => {
  return (
    <section className="military-panel rounded-2xl border border-sand/30 p-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.5em] text-sand/60">{base.city}</p>
          <h1 className="font-display text-3xl">{base.name}</h1>
          <p className="mt-3 max-w-2xl text-sm text-sand/70">{base.description}</p>
        </div>
        <div className="flex flex-col items-end">
          <p className="text-xs text-sand/50">Operational Strength</p>
          <p className="text-4xl font-display text-saffron">{totalSoldiers}</p>
          <span className={`mt-2 rounded-full border px-4 py-1 text-xs tracking-[0.4em] ${readiness.tone}`}>
            {readiness.label}
          </span>
          <p className="text-xs uppercase text-sand/50">{readiness.emphasis}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3 text-xs text-sand/60">
        {base.highlights.map((item) => (
          <span key={item} className="rounded border border-sand/30 px-3 py-1">
            {item}
          </span>
        ))}
      </div>
    </section>
  )
}

export default BaseSummary
