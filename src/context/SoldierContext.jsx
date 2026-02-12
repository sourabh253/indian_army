import { createContext, useContext, useEffect, useState } from 'react'
import { RANKS } from '../constants/options.js'
import { baseData } from '../constants/baseData.js'
import { generateId, readStorage, writeStorage } from '../utils/storage.js'

const SOLDIER_KEY = 'army_soldiers'

const getPreloadedSoldiers = () => {
  const preloaded = []
  Object.values(baseData).forEach((base) => {
    if (base.soldiers) {
      preloaded.push(
        ...base.soldiers.map((soldier) => ({
          ...soldier,
          updatedAt: soldier.updatedAt || new Date().toISOString(),
        }))
      )
    }
  })
  return preloaded
}

const seedSoldiers = () => [
  {
    id: 'sd-001',
    name: 'Capt. Kavya Menon',
    rank: 'Captain',
    regiment: 'Artillery Regiment',
    baseId: 'jodhpur-base',
    years: 9,
    ownerId: 'seed-officer',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-002',
    name: 'Hav. Sukhdeep Gill',
    rank: 'Havildar',
    regiment: 'Infantry Regiment',
    baseId: 'pathankot-base',
    years: 11,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-003',
    name: 'Naik Priya Rohit',
    rank: 'Naik',
    regiment: 'Signals',
    baseId: 'jaipur-base',
    years: 6,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-004',
    name: 'Maj. Kabir Tiwari',
    rank: 'Major',
    regiment: 'Mechanised Infantry',
    baseId: 'leh-base',
    years: 13,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-005',
    name: 'Sepoy Aman Chauhan',
    rank: 'Sepoy',
    regiment: 'Infantry Regiment',
    baseId: 'srinagar-base',
    years: 3,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-006',
    name: 'Lt. Col. Veer Saini',
    rank: 'Lieutenant Colonel',
    regiment: 'Armoured Corps',
    baseId: 'pune-base',
    years: 17,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-007',
    name: 'Subedar Raghav Negi',
    rank: 'Subedar',
    regiment: 'Engineers',
    baseId: 'jaisalmer-base',
    years: 14,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-008',
    name: 'Naib Subedar Manan Dutt',
    rank: 'Naib Subedar',
    regiment: 'Signals',
    baseId: 'leh-base',
    years: 12,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-009',
    name: 'Lance Naik Zoya Khan',
    rank: 'Lance Naik',
    regiment: 'Para Special Forces',
    baseId: 'jaipur-base',
    years: 5,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'sd-010',
    name: 'Subedar Major Rahul Rao',
    rank: 'Subedar Major',
    regiment: 'Armoured Corps',
    baseId: 'pathankot-base',
    years: 18,
    ownerId: 'seed',
    updatedAt: new Date().toISOString(),
  },
]

const SoldierContext = createContext()

export const SoldierProvider = ({ children }) => {
  const [storedSoldiers, setStoredSoldiers] = useState(() => readStorage(SOLDIER_KEY, []))

  useEffect(() => {
    writeStorage(SOLDIER_KEY, storedSoldiers)
  }, [storedSoldiers])

  const preloadedSoldiers = getPreloadedSoldiers()
  const allSoldiers = [...preloadedSoldiers, ...storedSoldiers]

  const registerSoldier = (payload) => {
    const profile = {
      id: payload.id ?? generateId('soldier'),
      ...payload,
      years: Number(payload.years),
      updatedAt: new Date().toISOString(),
    }

    setStoredSoldiers((prev) => {
      if (!profile.ownerId) return [...prev, profile]
      const existingIndex = prev.findIndex((entry) => entry.ownerId === profile.ownerId)
      if (existingIndex >= 0) {
        const clone = [...prev]
        clone[existingIndex] = { ...clone[existingIndex], ...profile }
        return clone
      }
      return [...prev, profile]
    })

    return profile
  }

  const getSoldiersByBase = (baseId) => allSoldiers.filter((soldier) => soldier.baseId === baseId)

  const getRankDistribution = (baseId) => {
    const distribution = RANKS.reduce((acc, rank) => ({ ...acc, [rank]: 0 }), {})
    getSoldiersByBase(baseId).forEach((soldier) => {
      distribution[soldier.rank] = (distribution[soldier.rank] ?? 0) + 1
    })
    return distribution
  }

  const getOperationalStrength = (baseId) => {
    const strength = getSoldiersByBase(baseId).length
    if (strength >= 12) {
      return { label: 'Operational Overmatch', tone: 'text-saffron', emphasis: 'High alert ready' }
    }
    if (strength >= 7) {
      return { label: 'Stable Readiness', tone: 'text-sand', emphasis: 'Mission steady' }
    }
    return { label: 'Reinforcement Needed', tone: 'text-red-300', emphasis: 'Deploy reserves' }
  }

  const getSoldierByOwner = (ownerId) => allSoldiers.find((soldier) => soldier.ownerId === ownerId)

  const getEquipmentByBase = (baseId) => {
    const base = Object.values(baseData).find((b) => b && b.equipment)
    const baseDataEntry = Object.entries(baseData).find(([key]) => key === baseId)
    return baseDataEntry ? baseDataEntry[1].equipment : []
  }

  return (
    <SoldierContext.Provider
      value={{
        soldiers: allSoldiers,
        registerSoldier,
        getSoldiersByBase,
        getRankDistribution,
        getOperationalStrength,
        getSoldierByOwner,
        getEquipmentByBase,
      }}
    >
      {children}
    </SoldierContext.Provider>
  )
}

export const useSoldiers = () => useContext(SoldierContext)
