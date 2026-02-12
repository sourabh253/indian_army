const EquipmentCard = ({ equipment }) => {
  const typeColors = {
    Armoured: 'border-saffron/50 bg-saffron/10',
    Artillery: 'border-red-400/50 bg-red-400/10',
    Aviation: 'border-sky-400/50 bg-sky-400/10',
    Transport: 'border-blue-400/50 bg-blue-400/10',
    Logistics: 'border-green-400/50 bg-green-400/10',
    Reconnaissance: 'border-purple-400/50 bg-purple-400/10',
    Support: 'border-yellow-400/50 bg-yellow-400/10',
    Surveillance: 'border-cyan-400/50 bg-cyan-400/10',
  }

  const color = typeColors[equipment.type] || 'border-sand/30 bg-sand/10'

  return (
    <div
      className={`military-panel rounded-xl border p-4 transition hover:scale-105 hover:border-saffron/70 ${color}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs uppercase tracking-[0.3em] text-sand/60">{equipment.type}</p>
          <h3 className="mt-2 font-display text-lg text-white">{equipment.name}</h3>
        </div>
      </div>
      <div className="mt-4 space-y-2 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-sand/70">Quantity:</span>
          <span className="font-display text-lg text-saffron">{equipment.quantity}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sand/70">Status:</span>
          <span className="rounded-full border border-green-400/60 bg-green-400/20 px-3 py-1 text-xs text-green-300">
            {equipment.status}
          </span>
        </div>
      </div>
    </div>
  )
}

export default EquipmentCard
