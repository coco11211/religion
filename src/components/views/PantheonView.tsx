import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Crown } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { Deity, DeityDomain, Alignment, DeityRelationship } from '@/types'

const domains: DeityDomain[] = [
  'war', 'wisdom', 'death', 'life', 'nature', 'tempest', 'trickery',
  'light', 'knowledge', 'forge', 'grave', 'order', 'peace', 'twilight',
  'love', 'harvest', 'sea', 'sky', 'earth', 'fire', 'chaos', 'time',
  'dreams', 'luck', 'justice', 'magic', 'crafts', 'travel', 'trade'
]

const alignments: Alignment[] = [
  'lawful-good', 'neutral-good', 'chaotic-good',
  'lawful-neutral', 'true-neutral', 'chaotic-neutral',
  'lawful-evil', 'neutral-evil', 'chaotic-evil'
]

const colors = [
  '#a855f7', '#f97316', '#3b82f6', '#10b981', '#ef4444',
  '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#f43f5e'
]

export default function PantheonView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const addDeity = useReligionStore((state) => state.addDeity)
  const updateDeity = useReligionStore((state) => state.updateDeity)
  const deleteDeity = useReligionStore((state) => state.deleteDeity)

  const [showForm, setShowForm] = useState(false)
  const [editingDeity, setEditingDeity] = useState<Deity | null>(null)
  const [selectedDeity, setSelectedDeity] = useState<Deity | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    domains: [] as DeityDomain[],
    alignment: 'true-neutral' as Alignment,
    symbol: '⭐',
    description: '',
    appearance: '',
    personality: '',
    power: 5,
    influence: 50,
    color: colors[0],
    myths: [] as string[],
    worshipperCount: 0,
    relationships: [] as DeityRelationship[],
  })

  const resetForm = () => {
    setFormData({
      name: '',
      title: '',
      domains: [],
      alignment: 'true-neutral',
      symbol: '⭐',
      description: '',
      appearance: '',
      personality: '',
      power: 5,
      influence: 50,
      color: colors[0],
      myths: [],
      worshipperCount: 0,
      relationships: [],
    })
    setEditingDeity(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingDeity) {
      updateDeity(editingDeity.id, formData)
    } else {
      addDeity(formData)
    }
    setShowForm(false)
    resetForm()
  }

  const handleEdit = (deity: Deity) => {
    setEditingDeity(deity)
    setFormData({
      name: deity.name,
      title: deity.title,
      domains: deity.domains,
      alignment: deity.alignment,
      symbol: deity.symbol,
      description: deity.description,
      appearance: deity.appearance,
      personality: deity.personality,
      power: deity.power,
      influence: deity.influence,
      color: deity.color,
      myths: deity.myths,
      worshipperCount: deity.worshipperCount,
      relationships: deity.relationships,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this deity?')) {
      deleteDeity(id)
      if (selectedDeity?.id === id) {
        setSelectedDeity(null)
      }
    }
  }

  const toggleDomain = (domain: DeityDomain) => {
    setFormData((prev) => ({
      ...prev,
      domains: prev.domains.includes(domain)
        ? prev.domains.filter((d) => d !== domain)
        : [...prev.domains, domain],
    }))
  }

  if (!currentReligion) return null

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Divine Pantheon</h1>
          <p className="text-gray-400">Manage the gods and goddesses of your religion</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Deity
        </motion.button>
      </div>

      {/* Deity Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={() => {
              setShowForm(false)
              resetForm()
            }}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold gradient-text mb-6">
                {editingDeity ? 'Edit Deity' : 'Create New Deity'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Title</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="God of..."
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Symbol</label>
                    <input
                      type="text"
                      value={formData.symbol}
                      onChange={(e) => setFormData({ ...formData, symbol: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      maxLength={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Color</label>
                    <div className="flex gap-2">
                      {colors.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onClick={() => setFormData({ ...formData, color })}
                          className={`w-8 h-8 rounded-full transition-transform ${
                            formData.color === color ? 'scale-125 ring-2 ring-white' : ''
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Alignment</label>
                  <select
                    value={formData.alignment}
                    onChange={(e) => setFormData({ ...formData, alignment: e.target.value as Alignment })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                  >
                    {alignments.map((alignment) => (
                      <option key={alignment} value={alignment}>
                        {alignment.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Domains</label>
                  <div className="grid grid-cols-4 gap-2">
                    {domains.map((domain) => (
                      <button
                        key={domain}
                        type="button"
                        onClick={() => toggleDomain(domain)}
                        className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                          formData.domains.includes(domain)
                            ? 'bg-divine-600 text-white'
                            : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Power (1-10)</label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={formData.power}
                      onChange={(e) => setFormData({ ...formData, power: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="text-center text-2xl font-bold text-divine-400">{formData.power}</div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Initial Influence (0-100)</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.influence}
                      onChange={(e) => setFormData({ ...formData, influence: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="text-center text-2xl font-bold text-divine-400">{formData.influence}%</div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Appearance</label>
                  <textarea
                    value={formData.appearance}
                    onChange={(e) => setFormData({ ...formData, appearance: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={2}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Personality</label>
                  <textarea
                    value={formData.personality}
                    onChange={(e) => setFormData({ ...formData, personality: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={2}
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
                  >
                    {editingDeity ? 'Update Deity' : 'Create Deity'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowForm(false)
                      resetForm()
                    }}
                    className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deities Grid */}
      {currentReligion.deities.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Crown className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Deities Yet</h3>
          <p className="text-gray-500">Create your first deity to start building your pantheon</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentReligion.deities.map((deity, index) => (
            <motion.div
              key={deity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 card-hover cursor-pointer"
              style={{ borderLeft: `4px solid ${deity.color}` }}
              onClick={() => setSelectedDeity(deity)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                    style={{ backgroundColor: `${deity.color}20`, color: deity.color }}
                  >
                    {deity.symbol}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{deity.name}</h3>
                    <p className="text-sm text-gray-400">{deity.title}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex flex-wrap gap-1">
                  {deity.domains.slice(0, 3).map((domain) => (
                    <span key={domain} className="px-2 py-1 bg-divine-900/30 text-divine-300 rounded text-xs">
                      {domain}
                    </span>
                  ))}
                  {deity.domains.length > 3 && (
                    <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                      +{deity.domains.length - 3}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Power</span>
                  <span className="font-semibold">{deity.power}/10</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Influence</span>
                  <span className="font-semibold" style={{ color: deity.color }}>{deity.influence.toFixed(0)}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{ width: `${deity.influence}%`, backgroundColor: deity.color }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEdit(deity)
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(deity.id)
                  }}
                  className="flex items-center justify-center px-3 py-2 bg-red-600 hover:bg-red-500 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Deity Detail Modal */}
      <AnimatePresence>
        {selectedDeity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
            onClick={() => setSelectedDeity(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-4xl"
                  style={{ backgroundColor: `${selectedDeity.color}20`, color: selectedDeity.color }}
                >
                  {selectedDeity.symbol}
                </div>
                <div>
                  <h2 className="text-3xl font-bold" style={{ color: selectedDeity.color }}>
                    {selectedDeity.name}
                  </h2>
                  <p className="text-lg text-gray-400">{selectedDeity.title}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Alignment</h3>
                  <p className="text-gray-300">
                    {selectedDeity.alignment.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Domains</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedDeity.domains.map((domain) => (
                      <span key={domain} className="px-3 py-1 bg-divine-900/30 text-divine-300 rounded">
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedDeity.description && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Description</h3>
                    <p className="text-gray-300">{selectedDeity.description}</p>
                  </div>
                )}

                {selectedDeity.appearance && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Appearance</h3>
                    <p className="text-gray-300">{selectedDeity.appearance}</p>
                  </div>
                )}

                {selectedDeity.personality && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Personality</h3>
                    <p className="text-gray-300">{selectedDeity.personality}</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-2">Power Level</h3>
                    <p className="text-3xl font-bold">{selectedDeity.power}/10</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-2">Worshippers</h3>
                    <p className="text-3xl font-bold">{selectedDeity.worshipperCount.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedDeity(null)}
                className="w-full mt-6 px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
