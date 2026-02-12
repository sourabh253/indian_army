const SoldierTable = ({ soldiers }) => {
  return (
    <section className="military-panel rounded-2xl border border-sand/30 p-0">
      <header className="border-b border-sand/20 px-6 py-4">
        <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Roster feed</p>
        <h2 className="font-display text-2xl">Registered Soldiers</h2>
      </header>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-dark-olive/40 text-left text-xs uppercase tracking-[0.4em] text-sand/60">
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Rank</th>
              <th className="px-6 py-3">Regiment</th>
              <th className="px-6 py-3">Years</th>
              <th className="px-6 py-3">Last Update</th>
            </tr>
          </thead>
          <tbody>
            {soldiers.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-6 text-center text-sand/60">
                  No soldiers registered for this base yet.
                </td>
              </tr>
            )}
            {soldiers.map((soldier) => (
              <tr key={soldier.id} className="border-t border-sand/15 text-sand/80">
                <td className="px-6 py-3 font-semibold text-white">{soldier.name}</td>
                <td className="px-6 py-3">{soldier.rank}</td>
                <td className="px-6 py-3">{soldier.regiment}</td>
                <td className="px-6 py-3">{soldier.years} yrs</td>
                <td className="px-6 py-3 text-xs text-sand/60">
                  {new Date(soldier.updatedAt).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default SoldierTable
