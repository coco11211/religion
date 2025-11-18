import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, BookText, TrendingUp } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { Doctrine, DoctrineCategory } from '@/types'

const categories: DoctrineCategory[] = [
  'cosmology', 'afterlife', 'morality', 'ritual', 'social',
  'theology', 'soteriology', 'eschatology', 'ethics', 'mysticism'
]

export default function DoctrinesView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const addDoctrine = useReligionStore((state) => state.addDoctrine)
  const updateDoctrine = useReligionStore((state) => state.updateDoctrine)
  const deleteDoctrine = useReligionStore((state) => state.deleteDoctrine)

  const [showForm, setShowForm] = useState(false)
  const [editingDoctrine, setEditingDoctrine] = useState<Doctrine | null>(null)
  const [selectedDoctrine, setSelectedDoctrine] = useState<Doctrine | null>(null)

  const [formData, setFormData] = useState<{
    name: string
    category: DoctrineCategory
    statement: string
    interpretation: string
    importance: number
    adherence: number
    controversialLevel: number
    relatedDoctrines: string[]
    driftHistory: any[]
  }>({
    name: '',
    category: 'theology',
    statement: '',
    interpretation: '',
    importance: 5,
    adherence: 80,
    controversialLevel: 0,
    relatedDoctrines: [],
    driftHistory: [],
  })

  const resetForm = () => {
    setFormData({
      name: '',
      category: 'theology',
      statement: '',
      interpretation: '',
      importance: 5,
      adherence: 80,
      controversialLevel: 0,
      relatedDoctrines: [],
      driftHistory: [],
    })
    setEditingDoctrine(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingDoctrine) {
      updateDoctrine(editingDoctrine.id, formData)
    } else {
      addDoctrine(formData)
    }
    setShowForm(false)
    resetForm()
  }

  const handleEdit = (doctrine: Doctrine) => {
    setEditingDoctrine(doctrine)
    setFormData({
      name: doctrine.name,
      category: doctrine.category,
      statement: doctrine.statement,
      interpretation: doctrine.interpretation,
      importance: doctrine.importance,
      adherence: doctrine.adherence,
      controversialLevel: doctrine.controversialLevel,
      relatedDoctrines: doctrine.relatedDoctrines,
      driftHistory: doctrine.driftHistory,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this doctrine?')) {
      deleteDoctrine(id)
      if (selectedDoctrine?.id === id) {
        setSelectedDoctrine(null)
      }
    }
  }

  if (!currentReligion) return null

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Core Doctrines</h1>
          <p className="text-gray-400">Define the beliefs and teachings of your faith</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Doctrine
        </motion.button>
      </div>

      {/* Doctrine Form Modal */}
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
                {editingDoctrine ? 'Edit Doctrine' : 'Create New Doctrine'}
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
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as DoctrineCategory })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Statement</label>
                  <textarea
                    value={formData.statement}
                    onChange={(e) => setFormData({ ...formData, statement: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={3}
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Interpretation</label>
                  <textarea
                    value={formData.interpretation}
                    onChange={(e) => setFormData({ ...formData, interpretation: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none"
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Importance (1-10)</label>
                    <input
                      type="range"
                      min="1"
                      max="10"
                      value={formData.importance}
                      onChange={(e) => setFormData({ ...formData, importance: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="text-center text-xl font-bold text-divine-400">{formData.importance}</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Adherence (0-100%)</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={formData.adherence}
                      onChange={(e) => setFormData({ ...formData, adherence: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="text-center text-xl font-bold text-green-400">{formData.adherence}%</div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Controversial (0-10)</label>
                    <input
                      type="range"
                      min="0"
                      max="10"
                      value={formData.controversialLevel}
                      onChange={(e) => setFormData({ ...formData, controversialLevel: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="text-center text-xl font-bold text-red-400">{formData.controversialLevel}</div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
                  >
                    {editingDoctrine ? 'Update Doctrine' : 'Create Doctrine'}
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

      {/* Doctrines Grid */}
      {currentReligion.doctrines.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <BookText className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Doctrines Yet</h3>
          <p className="text-gray-500">Create your first doctrine to establish core beliefs</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentReligion.doctrines.map((doctrine, index) => (
            <motion.div
              key={doctrine.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 card-hover cursor-pointer"
              onClick={() => setSelectedDoctrine(doctrine)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-divine-300 mb-1">{doctrine.name}</h3>
                  <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs capitalize">
                    {doctrine.category}
                  </span>
                </div>
                {doctrine.driftHistory.length > 0 && (
                  <div className="flex items-center gap-1 text-yellow-400">
                    <TrendingUp className="w-5 h-5" />
                    <span className="text-xs">{doctrine.driftHistory.length}</span>
                  </div>
                )}
              </div>

              <p className="text-sm text-gray-300 mb-4 line-clamp-2 italic">"{doctrine.statement}"</p>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Importance</span>
                  <span className="font-semibold">{doctrine.importance}/10</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Adherence</span>
                  <span className="font-semibold text-green-400">{doctrine.adherence}%</span>
                </div>
                {doctrine.controversialLevel > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Controversy</span>
                    <span className="font-semibold text-red-400">{doctrine.controversialLevel}/10</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEdit(doctrine)
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(doctrine.id)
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

      {/* Doctrine Detail Modal */}
      <AnimatePresence>
        {selectedDoctrine && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
            onClick={() => setSelectedDoctrine(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-3xl font-bold text-divine-300 mb-6">{selectedDoctrine.name}</h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Category</h3>
                  <p className="text-gray-300 capitalize">{selectedDoctrine.category}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Statement</h3>
                  <p className="text-gray-300 italic">"{selectedDoctrine.statement}"</p>
                </div>

                {selectedDoctrine.interpretation && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Interpretation</h3>
                    <p className="text-gray-300">{selectedDoctrine.interpretation}</p>
                  </div>
                )}

                <div className="grid grid-cols-3 gap-4 pt-4">
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Importance</h3>
                    <p className="text-xl font-bold">{selectedDoctrine.importance}/10</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Adherence</h3>
                    <p className="text-xl font-bold text-green-400">{selectedDoctrine.adherence}%</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Controversy</h3>
                    <p className="text-xl font-bold text-red-400">{selectedDoctrine.controversialLevel}/10</p>
                  </div>
                </div>

                {selectedDoctrine.driftHistory.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-3">Evolution History</h3>
                    <div className="space-y-3">
                      {selectedDoctrine.driftHistory.map((drift, index) => (
                        <div key={index} className="glass-dark rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-yellow-400 text-sm font-semibold">{drift.reason}</span>
                            <span className="text-xs text-gray-500">Year {drift.timestamp}</span>
                          </div>
                          <p className="text-xs text-gray-400 mb-1">From: "{drift.oldStatement}"</p>
                          <p className="text-xs text-gray-300">To: "{drift.newStatement}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => setSelectedDoctrine(null)}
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
