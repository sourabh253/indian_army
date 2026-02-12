import EquipmentCard from '../cards/EquipmentCard.jsx'

const EquipmentSection = ({ equipment }) => {
  if (!equipment || equipment.length === 0) {
    return null
  }

  return (
    <section className="military-panel rounded-2xl border border-sand/30 p-6">
      <header className="flex items-baseline justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sand/60">Deployed assets</p>
          <h2 className="font-display text-2xl">Operational Equipment</h2>
        </div>
        <span className="text-xs text-sand/60">Total types: {equipment.length}</span>
      </header>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {equipment.map((item) => (
          <EquipmentCard key={item.id} equipment={item} />
        ))}
      </div>
    </section>
  )
}

export default EquipmentSection
