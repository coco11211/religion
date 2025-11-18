import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Flame } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { Ritual, RitualFrequency, RitualStep } from '@/types'

const frequencies: RitualFrequency[] = ['daily', 'weekly', 'monthly', 'seasonal', 'yearly', 'rare', 'once']
const participantTypes = ['individual', 'small-group', 'congregation', 'mass'] as const

export default function RitualsView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const addRitual = useReligionStore((state) => state.addRitual)
  const updateRitual = useReligionStore((state) => state.updateRitual)
  const deleteRitual = useReligionStore((state) => state.deleteRitual)

  const [showForm, setShowForm] = useState(false)
  const [editingRitual, setEditingRitual] = useState<Ritual | null>(null)
  const [selectedRitual, setSelectedRitual] = useState<Ritual | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    purpose: '',
    frequency: 'weekly' as RitualFrequency,
    duration: '',
    participants: 'congregation' as typeof participantTypes[number],
    steps: [] as RitualStep[],
    requirements: [] as string[],
    associatedDeities: [] as string[],
    significance: 5,
    performanceCount: 0,
  })

  const [newStep, setNewStep] = useState('')
  const [newRequirement, setNewRequirement] = useState('')

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      purpose: '',
      frequency: 'weekly',
      duration: '',
      participants: 'congregation',
      steps: [],
      requirements: [],
      associatedDeities: [],
      significance: 5,
      performanceCount: 0,
    })
    setEditingRitual(null)
    setNewStep('')
    setNewRequirement('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingRitual) {
      updateRitual(editingRitual.id, formData)
    } else {
      addRitual(formData)
    }
    setShowForm(false)
    resetForm()
  }

  const handleEdit = (ritual: Ritual) => {
    setEditingRitual(ritual)
    setFormData({
      name: ritual.name,
      description: ritual.description,
      purpose: ritual.purpose,
      frequency: ritual.frequency,
      duration: ritual.duration,
      participants: ritual.participants,
      steps: ritual.steps,
      requirements: ritual.requirements,
      associatedDeities: ritual.associatedDeities,
      significance: ritual.significance,
      performanceCount: ritual.performanceCount,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this ritual?')) {
      deleteRitual(id)
      if (selectedRitual?.id === id) {
        setSelectedRitual(null)
      }
    }
  }

  const addStep = () => {
    if (newStep.trim()) {
      setFormData({
        ...formData,
        steps: [...formData.steps, {
          order: formData.steps.length + 1,
          action: newStep,
          description: '',
        }]
      })
      setNewStep('')
    }
  }

  const removeStep = (index: number) => {
    setFormData({
      ...formData,
      steps: formData.steps.filter((_, i) => i !== index).map((step, i) => ({
        ...step,
        order: i + 1
      }))
    })
  }

  const addRequirement = () => {
    if (newRequirement.trim()) {
      setFormData({
        ...formData,
        requirements: [...formData.requirements, newRequirement]
      })
      setNewRequirement('')
    }
  }

  const removeRequirement = (index: number) => {
    setFormData({
      ...formData,
      requirements: formData.requirements.filter((_, i) => i !== index)
    })
  }

  if (!currentReligion) return null

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Sacred Rituals</h1>
          <p className="text-gray-400">Define the ceremonial practices of your faith</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Ritual
        </motion.button>
      </div>

      {/* Ritual Form Modal */}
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
                {editingRitual ? 'Edit Ritual' : 'Create New Ritual'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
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
                  <label className="block text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={3}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Purpose</label>
                  <input
                    type="text"
                    value={formData.purpose}
                    onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    placeholder="e.g., Honor the gods, Seek blessing, Purification"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Frequency</label>
                    <select
                      value={formData.frequency}
                      onChange={(e) => setFormData({ ...formData, frequency: e.target.value as RitualFrequency })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    >
                      {frequencies.map((freq) => (
                        <option key={freq} value={freq}>{freq}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Duration</label>
                    <input
                      type="text"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="e.g., 1 hour"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Participants</label>
                    <select
                      value={formData.participants}
                      onChange={(e) => setFormData({ ...formData, participants: e.target.value as any })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    >
                      {participantTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Significance (1-10)</label>
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={formData.significance}
                    onChange={(e) => setFormData({ ...formData, significance: parseInt(e.target.value) })}
                    className="w-full"
                  />
                  <div className="text-center text-2xl font-bold text-sacred-400">{formData.significance}</div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Ritual Steps</label>
                  <div className="space-y-2 mb-2">
                    {formData.steps.map((step, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <span className="text-gray-400 w-8">{step.order}.</span>
                        <span className="flex-1 px-3 py-2 bg-gray-800/50 rounded">{step.action}</span>
                        <button
                          type="button"
                          onClick={() => removeStep(index)}
                          className="px-3 py-2 bg-red-600 hover:bg-red-500 rounded transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newStep}
                      onChange={(e) => setNewStep(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addStep())}
                      className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="Add a step..."
                    />
                    <button
                      type="button"
                      onClick={addStep}
                      className="px-4 py-2 bg-divine-600 hover:bg-divine-500 rounded-lg transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Requirements</label>
                  <div className="space-y-2 mb-2">
                    {formData.requirements.map((req, index) => (
                      <div key={index} className="flex gap-2 items-center">
                        <span className="flex-1 px-3 py-2 bg-gray-800/50 rounded">{req}</span>
                        <button
                          type="button"
                          onClick={() => removeRequirement(index)}
                          className="px-3 py-2 bg-red-600 hover:bg-red-500 rounded transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newRequirement}
                      onChange={(e) => setNewRequirement(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addRequirement())}
                      className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="Add a requirement..."
                    />
                    <button
                      type="button"
                      onClick={addRequirement}
                      className="px-4 py-2 bg-divine-600 hover:bg-divine-500 rounded-lg transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
                  >
                    {editingRitual ? 'Update Ritual' : 'Create Ritual'}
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

      {/* Rituals Grid */}
      {currentReligion.rituals.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Flame className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Rituals Yet</h3>
          <p className="text-gray-500">Create your first ritual to establish sacred practices</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentReligion.rituals.map((ritual, index) => (
            <motion.div
              key={ritual.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 card-hover cursor-pointer"
              onClick={() => setSelectedRitual(ritual)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-sacred-300 mb-1">{ritual.name}</h3>
                  <p className="text-sm text-gray-400">{ritual.purpose}</p>
                </div>
                <Flame className="w-8 h-8 text-sacred-400" />
              </div>

              <p className="text-sm text-gray-300 mb-4 line-clamp-2">{ritual.description}</p>

              <div className="flex gap-2 mb-4">
                <span className="px-2 py-1 bg-sacred-900/30 text-sacred-300 rounded text-xs">
                  {ritual.frequency}
                </span>
                <span className="px-2 py-1 bg-blue-900/30 text-blue-300 rounded text-xs">
                  {ritual.participants}
                </span>
                {ritual.duration && (
                  <span className="px-2 py-1 bg-purple-900/30 text-purple-300 rounded text-xs">
                    {ritual.duration}
                  </span>
                )}
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEdit(ritual)
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(ritual.id)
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

      {/* Ritual Detail Modal */}
      <AnimatePresence>
        {selectedRitual && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
            onClick={() => setSelectedRitual(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-3xl font-bold text-sacred-300 mb-6">{selectedRitual.name}</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Purpose</h3>
                  <p className="text-gray-300">{selectedRitual.purpose}</p>
                </div>

                {selectedRitual.description && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Description</h3>
                    <p className="text-gray-300">{selectedRitual.description}</p>
                  </div>
                )}

                {selectedRitual.steps.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Steps</h3>
                    <ol className="space-y-2">
                      {selectedRitual.steps.map((step) => (
                        <li key={step.order} className="flex gap-3">
                          <span className="text-sacred-400 font-semibold">{step.order}.</span>
                          <span className="text-gray-300">{step.action}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {selectedRitual.requirements.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Requirements</h3>
                    <ul className="space-y-1">
                      {selectedRitual.requirements.map((req, i) => (
                        <li key={i} className="text-gray-300">• {req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Frequency</h3>
                    <p className="text-xl font-bold capitalize">{selectedRitual.frequency}</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Performed</h3>
                    <p className="text-xl font-bold">{selectedRitual.performanceCount}×</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Significance</h3>
                    <p className="text-xl font-bold">{selectedRitual.significance}/10</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedRitual(null)}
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
