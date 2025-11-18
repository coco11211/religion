import { create } from 'zustand'
import type {
  Religion,
  Deity,
  Ritual,
  Festival,
  Doctrine,
  SacredText,
  Sect,
  TimelineEvent,
  ViewMode,
} from '@/types'
import { dbOperations } from '@/db/database'
import { simulateTimePassing } from '@/utils/timeSimulation'

interface ReligionStore {
  currentReligion: Religion | null
  viewMode: ViewMode
  selectedEntityId: string | null

  // Actions
  setCurrentReligion: (religion: Religion | null) => void
  setViewMode: (mode: ViewMode) => void
  setSelectedEntityId: (id: string | null) => void

  // Religion operations
  createNewReligion: (name: string, description: string) => void
  saveCurrentReligion: () => Promise<void>
  loadReligion: (id: string) => Promise<void>
  exportCurrentReligion: () => Promise<string>
  importReligion: (jsonData: string) => Promise<void>

  // Deity operations
  addDeity: (deity: Omit<Deity, 'id' | 'createdAt' | 'lastModified'>) => void
  updateDeity: (id: string, updates: Partial<Deity>) => void
  deleteDeity: (id: string) => void

  // Ritual operations
  addRitual: (ritual: Omit<Ritual, 'id' | 'createdAt' | 'lastModified'>) => void
  updateRitual: (id: string, updates: Partial<Ritual>) => void
  deleteRitual: (id: string) => void

  // Festival operations
  addFestival: (festival: Omit<Festival, 'id' | 'createdAt' | 'lastModified'>) => void
  updateFestival: (id: string, updates: Partial<Festival>) => void
  deleteFestival: (id: string) => void

  // Doctrine operations
  addDoctrine: (doctrine: Omit<Doctrine, 'id' | 'createdAt' | 'lastModified'>) => void
  updateDoctrine: (id: string, updates: Partial<Doctrine>) => void
  deleteDoctrine: (id: string) => void

  // Sacred Text operations
  addSacredText: (text: Omit<SacredText, 'id' | 'createdAt' | 'lastModified'>) => void
  updateSacredText: (id: string, updates: Partial<SacredText>) => void
  deleteSacredText: (id: string) => void

  // Sect operations
  addSect: (sect: Omit<Sect, 'id' | 'createdAt'>) => void
  updateSect: (id: string, updates: Partial<Sect>) => void
  deleteSect: (id: string) => void

  // Timeline operations
  addTimelineEvent: (event: Omit<TimelineEvent, 'id'>) => void

  // Time simulation
  advanceTime: (years: number) => void
}

const generateId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

export const useReligionStore = create<ReligionStore>((set, get) => ({
  currentReligion: null,
  viewMode: 'overview',
  selectedEntityId: null,

  setCurrentReligion: (religion) => set({ currentReligion: religion }),
  setViewMode: (mode) => set({ viewMode: mode }),
  setSelectedEntityId: (id) => set({ selectedEntityId: id }),

  createNewReligion: (name, description) => {
    const newReligion: Religion = {
      id: generateId('religion'),
      name,
      description,
      foundedAt: 0,
      deities: [],
      rituals: [],
      festivals: [],
      doctrines: [],
      sacredTexts: [],
      sects: [],
      demographics: {
        totalFollowers: 100,
        growth: 0,
        distribution: [],
        ageGroups: [],
        devotionLevels: [
          { level: 'casual', percentage: 40 },
          { level: 'regular', percentage: 35 },
          { level: 'devout', percentage: 20 },
          { level: 'fanatic', percentage: 5 },
        ],
      },
      timeline: [
        {
          id: generateId('event'),
          year: 0,
          type: 'founding',
          title: 'Founding of the Faith',
          description: `The ${name} was founded.`,
          impact: 10,
        },
      ],
      currentYear: 0,
      createdAt: Date.now(),
      lastModified: Date.now(),
    }
    set({ currentReligion: newReligion, viewMode: 'overview' })
  },

  saveCurrentReligion: async () => {
    const religion = get().currentReligion
    if (religion) {
      religion.lastModified = Date.now()
      await dbOperations.saveReligion(religion)
    }
  },

  loadReligion: async (id) => {
    const religion = await dbOperations.getReligion(id)
    if (religion) {
      set({ currentReligion: religion })
    }
  },

  exportCurrentReligion: async () => {
    const religion = get().currentReligion
    if (!religion) throw new Error('No religion loaded')
    return JSON.stringify(religion, null, 2)
  },

  importReligion: async (jsonData) => {
    const religion = await dbOperations.importReligion(jsonData)
    set({ currentReligion: religion })
  },

  addDeity: (deityData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newDeity: Deity = {
      ...deityData,
      id: generateId('deity'),
      createdAt: Date.now(),
      lastModified: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        deities: [...religion.deities, newDeity],
      },
    })
  },

  updateDeity: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        deities: religion.deities.map((d) =>
          d.id === id ? { ...d, ...updates, lastModified: Date.now() } : d
        ),
      },
    })
  },

  deleteDeity: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        deities: religion.deities.filter((d) => d.id !== id),
      },
    })
  },

  addRitual: (ritualData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newRitual: Ritual = {
      ...ritualData,
      id: generateId('ritual'),
      createdAt: Date.now(),
      lastModified: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        rituals: [...religion.rituals, newRitual],
      },
    })
  },

  updateRitual: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        rituals: religion.rituals.map((r) =>
          r.id === id ? { ...r, ...updates, lastModified: Date.now() } : r
        ),
      },
    })
  },

  deleteRitual: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        rituals: religion.rituals.filter((r) => r.id !== id),
      },
    })
  },

  addFestival: (festivalData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newFestival: Festival = {
      ...festivalData,
      id: generateId('festival'),
      createdAt: Date.now(),
      lastModified: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        festivals: [...religion.festivals, newFestival],
      },
    })
  },

  updateFestival: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        festivals: religion.festivals.map((f) =>
          f.id === id ? { ...f, ...updates, lastModified: Date.now() } : f
        ),
      },
    })
  },

  deleteFestival: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        festivals: religion.festivals.filter((f) => f.id !== id),
      },
    })
  },

  addDoctrine: (doctrineData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newDoctrine: Doctrine = {
      ...doctrineData,
      id: generateId('doctrine'),
      createdAt: Date.now(),
      lastModified: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        doctrines: [...religion.doctrines, newDoctrine],
      },
    })
  },

  updateDoctrine: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        doctrines: religion.doctrines.map((d) =>
          d.id === id ? { ...d, ...updates, lastModified: Date.now() } : d
        ),
      },
    })
  },

  deleteDoctrine: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        doctrines: religion.doctrines.filter((d) => d.id !== id),
      },
    })
  },

  addSacredText: (textData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newText: SacredText = {
      ...textData,
      id: generateId('text'),
      createdAt: Date.now(),
      lastModified: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        sacredTexts: [...religion.sacredTexts, newText],
      },
    })
  },

  updateSacredText: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        sacredTexts: religion.sacredTexts.map((t) =>
          t.id === id ? { ...t, ...updates, lastModified: Date.now() } : t
        ),
      },
    })
  },

  deleteSacredText: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        sacredTexts: religion.sacredTexts.filter((t) => t.id !== id),
      },
    })
  },

  addSect: (sectData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newSect: Sect = {
      ...sectData,
      id: generateId('sect'),
      createdAt: Date.now(),
    }

    set({
      currentReligion: {
        ...religion,
        sects: [...religion.sects, newSect],
      },
    })
  },

  updateSect: (id, updates) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        sects: religion.sects.map((s) => (s.id === id ? { ...s, ...updates } : s)),
      },
    })
  },

  deleteSect: (id) => {
    const religion = get().currentReligion
    if (!religion) return

    set({
      currentReligion: {
        ...religion,
        sects: religion.sects.filter((s) => s.id !== id),
      },
    })
  },

  addTimelineEvent: (eventData) => {
    const religion = get().currentReligion
    if (!religion) return

    const newEvent: TimelineEvent = {
      ...eventData,
      id: generateId('event'),
    }

    set({
      currentReligion: {
        ...religion,
        timeline: [...religion.timeline, newEvent].sort((a, b) => a.year - b.year),
      },
    })
  },

  advanceTime: (years) => {
    const religion = get().currentReligion
    if (!religion) return

    const updatedReligion = simulateTimePassing(religion, years)
    set({ currentReligion: updatedReligion })
  },
}))
