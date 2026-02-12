export const BASES = [
  {
    id: 'jaipur-base',
    name: 'Jaipur Desert Shield Base',
    city: 'Jaipur, Rajasthan',
    description:
      'Southern Command forward logistics base securing the Thar approaches with rapid armored response units.',
    highlights: ['Armored readiness', 'Signals regiment hub', 'Thar aerial patrols'],
    accent: '#d4c18a',
  },
  {
    id: 'jodhpur-base',
    name: 'Jodhpur Strike Corps Garrison',
    city: 'Jodhpur, Rajasthan',
    description:
      'Hosts elements of the XXI Strike Corps with artillery calibration ranges and drone reconnaissance faculty.',
    highlights: ['Artillery school', 'Desert warfare labs', 'Integrated drone wing'],
    accent: '#ff9933',
  },
  {
    id: 'pathankot-base',
    name: 'Pathankot Sentinel Station',
    city: 'Pathankot, Punjab',
    description:
      'Tri-service node covering western air corridor with high-alert mechanized infantry formations.',
    highlights: ['Air defence grid', 'Forward surgical teams', 'Night ops range'],
    accent: '#b5c48c',
  },
  {
    id: 'leh-base',
    name: 'Leh High-Altitude Command',
    city: 'Leh, Ladakh',
    description:
      'Controls northern glacier posts with acclimatized mountain divisions and UAV relay stations.',
    highlights: ['Glacier logistics', 'UAV control towers', 'Winter survival school'],
    accent: '#8fb2a6',
  },
  {
    id: 'pune-base',
    name: 'Pune Southern Command HQ',
    city: 'Pune, Maharashtra',
    description:
      'Primary command-and-control centre overseeing modernization, cyber, and training pipelines.',
    highlights: ['Cyber defence lab', 'Logistics nerve centre', 'Officer academy'],
    accent: '#f7b267',
  },
  {
    id: 'srinagar-base',
    name: 'Srinagar Valley Response Base',
    city: 'Srinagar, Jammu & Kashmir',
    description:
      'Maintains readiness for northern counter-insurgency grids with heliborne quick reaction teams.',
    highlights: ['Heliborne QRTs', 'Counter-infiltration nets', '24x7 surveillance'],
    accent: '#d8dba7',
  },
  {
    id: 'jaisalmer-base',
    name: 'Jaisalmer Camouflage Brigade',
    city: 'Jaisalmer, Rajasthan',
    description:
      'Desert Corps live-fire base training armored regiments for deep thrust operations.',
    highlights: ['Live-fire corridors', 'Armored drills', 'Logistics convoys'],
    accent: '#c2a878',
  },
]

export const BASE_LOOKUP = Object.fromEntries(BASES.map((base) => [base.id, base]))
