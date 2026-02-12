import { useState } from 'react'
import { BASES } from '../constants/bases'
import { baseData } from '../constants/baseData'

const Equipment = () => {
  const [selectedBase, setSelectedBase] = useState('all')

  // Collect all equipment from all bases
  const allEquipment = []
  Object.entries(baseData).forEach(([baseId, baseInfo]) => {
    if (baseInfo.equipment) {
      baseInfo.equipment.forEach(item => {
        allEquipment.push({
          ...item,
          baseId,
          baseName: BASES.find(b => b.id === baseId)?.name || baseId
        })
      })
    }
  })

  // Filter equipment based on selected base
  const filteredEquipment = selectedBase === 'all'
    ? allEquipment
    : allEquipment.filter(item => item.baseId === selectedBase)

  // Group equipment by type
  const equipmentByType = {}
  filteredEquipment.forEach(item => {
    if (!equipmentByType[item.type]) {
      equipmentByType[item.type] = []
    }
    equipmentByType[item.type].push(item)
  })

  // Type-specific colors and icons
  const typeConfig = {
    'Armoured': { icon: '🛡️', color: 'border-saffron/60 text-saffron' },
    'Artillery': { icon: '🎯', color: 'border-red-500/60 text-red-400' },
    'Aviation': { icon: '🚁', color: 'border-blue-400/60 text-blue-300' },
    'Logistics': { icon: '🚛', color: 'border-green-600/60 text-green-400' },
    'Engineering': { icon: '⚙️', color: 'border-yellow-600/60 text-yellow-400' },
    'Communication': { icon: '📡', color: 'border-purple-500/60 text-purple-400' },
    'Transport': { icon: '✈️', color: 'border-cyan-400/60 text-cyan-300' },
    'default': { icon: '⚔️', color: 'border-sand/60 text-sand' }
  }

  const getTypeConfig = (type) => typeConfig[type] || typeConfig['default']

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a2a10] via-[#0e100c] to-[#0e100c]">
      {/* Header Section */}
      <section className="relative w-full border-b-4 border-sand/40 bg-gradient-to-r from-[#2a3a20]/80 to-[#1a2a10]/80 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            <h1 className="font-display text-5xl text-white tracking-widest uppercase">Equipment Inventory</h1>
            <p className="max-w-3xl text-base text-sand/80">
              Complete military hardware and assets across all Indian Army strategic bases
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="military-panel rounded-lg border-2 border-sand/30 p-6">
          <h2 className="font-display text-xl text-saffron uppercase tracking-widest mb-4">Filter by Base</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setSelectedBase('all')}
              className={`rounded px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                selectedBase === 'all'
                  ? 'border-2 border-saffron bg-saffron/20 text-saffron'
                  : 'border-2 border-sand/40 text-sand/80 hover:border-sand/60'
              }`}
            >
              All Bases
            </button>
            {BASES.map(base => (
              <button
                key={base.id}
                onClick={() => setSelectedBase(base.id)}
                className={`rounded px-4 py-2 text-xs font-semibold uppercase tracking-widest transition ${
                  selectedBase === base.id
                    ? 'border-2 border-saffron bg-saffron/20 text-saffron'
                    : 'border-2 border-sand/40 text-sand/80 hover:border-sand/60'
                }`}
              >
                {base.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Grid by Type */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {Object.entries(equipmentByType).map(([type, items]) => {
          const config = getTypeConfig(type)
          return (
            <div key={type} className="mb-12">
              {/* Type Header */}
              <div className="mb-6 flex items-center gap-3 border-b-2 border-sand/20 pb-4">
                <span className="text-3xl">{config.icon}</span>
                <h2 className={`font-display text-2xl uppercase tracking-widest ${config.color}`}>
                  {type}
                </h2>
                <span className="ml-auto text-xs text-sand/60 font-semibold uppercase">
                  {items.length} {items.length === 1 ? 'Asset' : 'Assets'}
                </span>
              </div>

              {/* Equipment Cards Grid */}
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {items.map(item => (
                  <div
                    key={item.id}
                    className={`military-panel rounded-lg border-2 p-6 transition hover:border-saffron/60 ${config.color}`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="font-semibold text-white text-lg">{item.name}</h3>
                        <p className="text-xs text-sand/60 uppercase tracking-widest mt-1">{item.baseName}</p>
                      </div>
                      <span className="text-4xl opacity-30">{config.icon}</span>
                    </div>

                    <div className="space-y-3 border-t border-sand/10 pt-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-sand/60 uppercase">Quantity</span>
                        <span className="font-display text-3xl text-saffron">{item.quantity}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-xs text-sand/60 uppercase">Status</span>
                        <span className={`text-xs font-semibold uppercase px-3 py-1 rounded ${
                          item.status === 'operational'
                            ? 'bg-green-600/30 text-green-300 border border-green-600/60'
                            : item.status === 'maintenance'
                            ? 'bg-yellow-600/30 text-yellow-300 border border-yellow-600/60'
                            : 'bg-red-600/30 text-red-300 border border-red-600/60'
                        }`}>
                          {item.status}
                        </span>
                      </div>

                      {item.description && (
                        <div className="pt-2 border-t border-sand/10">
                          <p className="text-xs text-sand/70 italic">{item.description}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        {filteredEquipment.length === 0 && (
          <div className="military-panel rounded-lg border-2 border-sand/30 p-12 text-center">
            <p className="text-sand/60 uppercase tracking-widest">No equipment found for selected base</p>
          </div>
        )}
      </section>

      {/* Summary Stats */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-4">
          <div className="military-panel rounded-lg border-2 border-sand/30 p-6 text-center">
            <p className="text-xs text-sand/60 uppercase tracking-widest">Total Assets</p>
            <p className="font-display text-4xl text-saffron mt-3">{allEquipment.length}</p>
          </div>

          <div className="military-panel rounded-lg border-2 border-sand/30 p-6 text-center">
            <p className="text-xs text-sand/60 uppercase tracking-widest">Equipment Types</p>
            <p className="font-display text-4xl text-saffron mt-3">{Object.keys(equipmentByType).length}</p>
          </div>

          <div className="military-panel rounded-lg border-2 border-sand/30 p-6 text-center">
            <p className="text-xs text-sand/60 uppercase tracking-widest">Operational</p>
            <p className="font-display text-4xl text-green-400 mt-3">
              {allEquipment.filter(e => e.status === 'operational').length}
            </p>
          </div>

          <div className="military-panel rounded-lg border-2 border-sand/30 p-6 text-center">
            <p className="text-xs text-sand/60 uppercase tracking-widest">Total Quantity</p>
            <p className="font-display text-4xl text-saffron mt-3">
              {allEquipment.reduce((sum, item) => sum + item.quantity, 0)}
            </p>
          </div>
        </div>
      </section>

      {/* Spacer before footer */}
      <div className="h-8" />
    </div>
  )
}

export default Equipment
