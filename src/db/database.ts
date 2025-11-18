import Dexie, { Table } from 'dexie'
import type { Religion } from '@/types'

export class ReligionDatabase extends Dexie {
  religions!: Table<Religion, string>

  constructor() {
    super('VirtualReligionBuilder')

    this.version(1).stores({
      religions: 'id, name, createdAt, lastModified',
    })
  }
}

export const db = new ReligionDatabase()

// Database operations
export const dbOperations = {
  async saveReligion(religion: Religion): Promise<void> {
    await db.religions.put(religion)
  },

  async getReligion(id: string): Promise<Religion | undefined> {
    return await db.religions.get(id)
  },

  async getAllReligions(): Promise<Religion[]> {
    return await db.religions.toArray()
  },

  async deleteReligion(id: string): Promise<void> {
    await db.religions.delete(id)
  },

  async exportReligion(id: string): Promise<string> {
    const religion = await db.religions.get(id)
    if (!religion) throw new Error('Religion not found')
    return JSON.stringify(religion, null, 2)
  },

  async importReligion(jsonData: string): Promise<Religion> {
    const religion = JSON.parse(jsonData) as Religion
    religion.id = `religion-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    religion.lastModified = Date.now()
    await db.religions.put(religion)
    return religion
  },
}
