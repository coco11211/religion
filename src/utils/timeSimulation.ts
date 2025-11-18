import type { Religion, DoctrineDrift, TimelineEvent } from '@/types'

const random = (min: number, max: number) => Math.random() * (max - min) + min
const randomInt = (min: number, max: number) => Math.floor(random(min, max + 1))
const chance = (probability: number) => Math.random() < probability

export function simulateTimePassing(religion: Religion, years: number): Religion {
  let updatedReligion = { ...religion }

  for (let i = 0; i < years; i++) {
    updatedReligion.currentYear += 1
    const currentYear = updatedReligion.currentYear

    // Simulate doctrine drift
    if (chance(0.15)) {
      updatedReligion = simulateDoctrineDrift(updatedReligion, currentYear)
    }

    // Simulate demographic changes
    updatedReligion = simulateDemographicChanges(updatedReligion)

    // Simulate festival performance
    updatedReligion = simulateFestivalOccurrences(updatedReligion)

    // Simulate ritual performances
    updatedReligion = simulateRitualPerformances(updatedReligion)

    // Chance of significant events
    if (chance(0.1)) {
      updatedReligion = generateRandomEvent(updatedReligion, currentYear)
    }

    // Chance of schism
    if (chance(0.05) && updatedReligion.doctrines.length > 3) {
      updatedReligion = generateSchism(updatedReligion, currentYear)
    }

    // Update deity influence based on worship
    updatedReligion = updateDeityInfluence(updatedReligion)
  }

  return updatedReligion
}

function simulateDoctrineDrift(religion: Religion, currentYear: number): Religion {
  if (religion.doctrines.length === 0) return religion

  const doctrineIndex = randomInt(0, religion.doctrines.length - 1)
  const doctrine = religion.doctrines[doctrineIndex]

  // Higher controversy = more likely to drift
  const driftChance = doctrine.controversialLevel / 100

  if (!chance(driftChance)) return religion

  const driftTypes = [
    {
      reason: 'Reinterpretation by scholars',
      modifier: (stmt: string) => stmt + ' However, modern understanding reveals deeper nuances.',
    },
    {
      reason: 'Cultural adaptation',
      modifier: (stmt: string) => 'In contemporary context, ' + stmt.toLowerCase(),
    },
    {
      reason: 'Theological debate resolution',
      modifier: (stmt: string) => stmt + ' This interpretation has been refined through collective wisdom.',
    },
    {
      reason: 'Prophetic revelation',
      modifier: (stmt: string) => 'It has been revealed that ' + stmt.toLowerCase(),
    },
  ]

  const driftType = driftTypes[randomInt(0, driftTypes.length - 1)]
  const oldStatement = doctrine.statement
  const newStatement = driftType.modifier(oldStatement)

  const drift: DoctrineDrift = {
    timestamp: currentYear,
    oldStatement,
    newStatement,
    reason: driftType.reason,
    causeType: 'natural',
  }

  const updatedDoctrines = religion.doctrines.map((d, idx) =>
    idx === doctrineIndex
      ? {
          ...d,
          statement: newStatement,
          driftHistory: [...d.driftHistory, drift],
          lastModified: Date.now(),
        }
      : d
  )

  const event: TimelineEvent = {
    id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    year: currentYear,
    type: 'reform',
    title: `Doctrinal Evolution: ${doctrine.name}`,
    description: `The doctrine of ${doctrine.name} has evolved. ${driftType.reason}.`,
    impact: Math.ceil(doctrine.importance / 2),
  }

  return {
    ...religion,
    doctrines: updatedDoctrines,
    timeline: [...religion.timeline, event].sort((a, b) => a.year - b.year),
  }
}

function simulateDemographicChanges(religion: Religion): Religion {
  const baseGrowth = random(-0.05, 0.15) // -5% to +15% growth per year
  const deityInfluenceBonus = religion.deities.reduce((sum, d) => sum + d.influence, 0) / (religion.deities.length * 100)
  const ritualBonus = religion.rituals.length * 0.01
  const festivalBonus = religion.festivals.length * 0.01

  const totalGrowth = baseGrowth + deityInfluenceBonus + ritualBonus + festivalBonus
  const newFollowerCount = Math.max(10, Math.floor(religion.demographics.totalFollowers * (1 + totalGrowth)))

  return {
    ...religion,
    demographics: {
      ...religion.demographics,
      totalFollowers: newFollowerCount,
      growth: totalGrowth * 100,
    },
  }
}

function simulateFestivalOccurrences(religion: Religion): Religion {
  const updatedFestivals = religion.festivals.map((festival) => ({
    ...festival,
    celebrationCount: festival.celebrationCount + 1,
  }))

  return {
    ...religion,
    festivals: updatedFestivals,
  }
}

function simulateRitualPerformances(religion: Religion): Religion {
  const updatedRituals = religion.rituals.map((ritual) => {
    let performanceIncrease = 0
    switch (ritual.frequency) {
      case 'daily':
        performanceIncrease = 365
        break
      case 'weekly':
        performanceIncrease = 52
        break
      case 'monthly':
        performanceIncrease = 12
        break
      case 'seasonal':
        performanceIncrease = 4
        break
      case 'yearly':
        performanceIncrease = 1
        break
      case 'rare':
        performanceIncrease = chance(0.1) ? 1 : 0
        break
      default:
        performanceIncrease = 0
    }

    return {
      ...ritual,
      performanceCount: ritual.performanceCount + performanceIncrease,
    }
  })

  return {
    ...religion,
    rituals: updatedRituals,
  }
}

function generateRandomEvent(religion: Religion, currentYear: number): Religion {
  const eventTypes = [
    { type: 'miracle' as const, title: 'Divine Miracle Witnessed', impact: 8 },
    { type: 'persecution' as const, title: 'Period of Persecution', impact: -6 },
    { type: 'expansion' as const, title: 'Rapid Expansion', impact: 7 },
    { type: 'revelation' as const, title: 'New Revelation Received', impact: 9 },
  ]

  const eventType = eventTypes[randomInt(0, eventTypes.length - 1)]

  const event: TimelineEvent = {
    id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    year: currentYear,
    type: eventType.type,
    title: eventType.title,
    description: `A significant event occurred in year ${currentYear}.`,
    impact: eventType.impact,
  }

  // Modify followers based on event
  const followerMultiplier = 1 + (eventType.impact / 100)
  const newFollowerCount = Math.max(10, Math.floor(religion.demographics.totalFollowers * followerMultiplier))

  return {
    ...religion,
    demographics: {
      ...religion.demographics,
      totalFollowers: newFollowerCount,
    },
    timeline: [...religion.timeline, event].sort((a, b) => a.year - b.year),
  }
}

function generateSchism(religion: Religion, currentYear: number): Religion {
  const controversialDoctrines = religion.doctrines.filter((d) => d.controversialLevel > 5)
  if (controversialDoctrines.length === 0) return religion

  const doctrine = controversialDoctrines[randomInt(0, controversialDoctrines.length - 1)]

  const sectNames = [
    'Reformed',
    'Orthodox',
    'Traditionalist',
    'Progressive',
    'Fundamentalist',
    'Mystic',
    'Ascetic',
    'Ecstatic',
  ]
  const sectName = `${sectNames[randomInt(0, sectNames.length - 1)]} ${religion.name}`

  const newSect = {
    id: `sect-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    name: sectName,
    description: `A breakaway sect formed due to disagreements over ${doctrine.name}`,
    foundingReason: `Doctrinal dispute regarding ${doctrine.name}`,
    foundedAt: currentYear,
    parentReligionId: religion.id,
    distinctiveBeliefs: [`Alternative interpretation of ${doctrine.name}`],
    modifiedDoctrines: [{ doctrineId: doctrine.id, modification: 'Reinterpreted with stricter/looser adherence' }],
    leadership: 'Charismatic leader',
    followerCount: Math.floor(religion.demographics.totalFollowers * random(0.05, 0.2)),
    growth: random(0, 10),
    createdAt: Date.now(),
  }

  const event: TimelineEvent = {
    id: `event-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    year: currentYear,
    type: 'schism',
    title: `Formation of ${sectName}`,
    description: `A schism occurred over the doctrine of ${doctrine.name}, leading to the formation of ${sectName}.`,
    impact: 6,
  }

  return {
    ...religion,
    sects: [...religion.sects, newSect],
    demographics: {
      ...religion.demographics,
      totalFollowers: religion.demographics.totalFollowers - newSect.followerCount,
    },
    timeline: [...religion.timeline, event].sort((a, b) => a.year - b.year),
  }
}

function updateDeityInfluence(religion: Religion): Religion {
  const updatedDeities = religion.deities.map((deity) => {
    // Count associations
    const ritualAssociations = religion.rituals.filter((r) => r.associatedDeities.includes(deity.id)).length
    const festivalAssociations = religion.festivals.filter((f) => f.associatedDeities.includes(deity.id)).length

    const influenceChange = (ritualAssociations + festivalAssociations) * 0.5
    const newInfluence = Math.min(100, Math.max(0, deity.influence + random(-2, influenceChange)))

    return {
      ...deity,
      influence: newInfluence,
      worshipperCount: Math.floor((religion.demographics.totalFollowers * newInfluence) / 100),
    }
  })

  return {
    ...religion,
    deities: updatedDeities,
  }
}
