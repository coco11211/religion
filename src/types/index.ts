// Core Entity Types

export type Alignment = 'lawful-good' | 'neutral-good' | 'chaotic-good' |
                        'lawful-neutral' | 'true-neutral' | 'chaotic-neutral' |
                        'lawful-evil' | 'neutral-evil' | 'chaotic-evil'

export type DeityDomain =
  | 'war' | 'wisdom' | 'death' | 'life' | 'nature' | 'tempest' | 'trickery'
  | 'light' | 'knowledge' | 'forge' | 'grave' | 'order' | 'peace' | 'twilight'
  | 'love' | 'harvest' | 'sea' | 'sky' | 'earth' | 'fire' | 'chaos' | 'time'
  | 'dreams' | 'luck' | 'justice' | 'magic' | 'crafts' | 'travel' | 'trade'

export interface Deity {
  id: string
  name: string
  title: string
  domains: DeityDomain[]
  alignment: Alignment
  symbol: string
  description: string
  appearance: string
  personality: string
  power: number // 1-10 scale
  influence: number // 0-100 scale
  relationships: DeityRelationship[]
  createdAt: number
  lastModified: number
  color: string
  myths: string[]
  worshipperCount: number
}

export interface DeityRelationship {
  deityId: string
  type: 'allied' | 'friendly' | 'neutral' | 'rival' | 'enemy' | 'parent' | 'child' | 'lover' | 'sibling'
  strength: number // 1-10
  description: string
}

export type RitualFrequency = 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'yearly' | 'rare' | 'once'

export interface Ritual {
  id: string
  name: string
  description: string
  purpose: string
  frequency: RitualFrequency
  duration: string // e.g., "2 hours", "3 days"
  participants: 'individual' | 'small-group' | 'congregation' | 'mass'
  steps: RitualStep[]
  requirements: string[]
  associatedDeities: string[] // deity IDs
  significance: number // 1-10
  createdAt: number
  lastModified: number
  performanceCount: number
}

export interface RitualStep {
  order: number
  action: string
  description: string
  duration?: string
}

export type Season = 'spring' | 'summer' | 'autumn' | 'winter'

export interface Festival {
  id: string
  name: string
  description: string
  season: Season
  dayOfYear: number // 1-365
  duration: number // in days
  purpose: string
  activities: string[]
  associatedDeities: string[] // deity IDs
  traditions: string[]
  significance: number // 1-10
  createdAt: number
  lastModified: number
  celebrationCount: number
}

export type DoctrineCategory =
  | 'cosmology' | 'afterlife' | 'morality' | 'ritual' | 'social'
  | 'theology' | 'soteriology' | 'eschatology' | 'ethics' | 'mysticism'

export interface Doctrine {
  id: string
  name: string
  category: DoctrineCategory
  statement: string
  interpretation: string
  importance: number // 1-10
  adherence: number // 0-100% how strictly followed
  controversialLevel: number // 0-10
  relatedDoctrines: string[] // doctrine IDs
  createdAt: number
  lastModified: number
  driftHistory: DoctrineDrift[]
}

export interface DoctrineDrift {
  timestamp: number
  oldStatement: string
  newStatement: string
  reason: string
  causeType: 'natural' | 'schism' | 'revelation' | 'reform' | 'external-influence'
}

export interface SacredText {
  id: string
  title: string
  type: 'scripture' | 'prayer' | 'hymn' | 'prophecy' | 'myth' | 'law' | 'wisdom'
  content: string
  author?: string
  dateWritten: number
  significance: number // 1-10
  associatedDeities: string[]
  relatedDoctrines: string[]
  createdAt: number
  lastModified: number
}

export interface Sect {
  id: string
  name: string
  description: string
  foundingReason: string
  foundedAt: number
  parentReligionId?: string
  distinctiveBeliefs: string[]
  modifiedDoctrines: { doctrineId: string; modification: string }[]
  leadership: string
  followerCount: number
  growth: number // percentage growth rate
  createdAt: number
}

export interface Demographics {
  totalFollowers: number
  growth: number // percentage
  distribution: {
    region: string
    count: number
    percentage: number
  }[]
  ageGroups: {
    range: string
    percentage: number
  }[]
  devotionLevels: {
    level: 'casual' | 'regular' | 'devout' | 'fanatic'
    percentage: number
  }[]
}

export interface Religion {
  id: string
  name: string
  description: string
  foundedAt: number
  deities: Deity[]
  rituals: Ritual[]
  festivals: Festival[]
  doctrines: Doctrine[]
  sacredTexts: SacredText[]
  sects: Sect[]
  demographics: Demographics
  timeline: TimelineEvent[]
  currentYear: number
  createdAt: number
  lastModified: number
}

export interface TimelineEvent {
  id: string
  year: number
  type: 'founding' | 'revelation' | 'schism' | 'reform' | 'miracle' | 'persecution' | 'expansion' | 'decline' | 'custom'
  title: string
  description: string
  impact: number // 1-10
}

export type ViewMode = 'pantheon' | 'rituals' | 'festivals' | 'doctrines' | 'texts' | 'demographics' | 'timeline' | 'overview'
