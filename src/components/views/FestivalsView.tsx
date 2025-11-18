import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, Calendar } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { Festival, Season } from '@/types'

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter']

const seasonColors = {
  spring: '#10b981',
  summer: '#f59e0b',
  autumn: '#f97316',
  winter: '#3b82f6',
}

export default function FestivalsView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const addFestival = useReligionStore((state) => state.addFestival)
  const updateFestival = useReligionStore((state) => state.updateFestival)
  const deleteFestival = useReligionStore((state) => state.deleteFestival)

  const [showForm, setShowForm] = useState(false)
  const [editingFestival, setEditingFestival] = useState<Festival | null>(null)
  const [selectedFestival, setSelectedFestival] = useState<Festival | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    season: 'spring' as Season,
    dayOfYear: 1,
    duration: 1,
    purpose: '',
    activities: [] as string[],
    associatedDeities: [] as string[],
    traditions: [] as string[],
    significance: 5,
    celebrationCount: 0,
  })

  const [newActivity, setNewActivity] = useState('')
  const [newTradition, setNewTradition] = useState('')

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      season: 'spring',
      dayOfYear: 1,
      duration: 1,
      purpose: '',
      activities: [],
      associatedDeities: [],
      traditions: [],
      significance: 5,
      celebrationCount: 0,
    })
    setEditingFestival(null)
    setNewActivity('')
    setNewTradition('')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingFestival) {
      updateFestival(editingFestival.id, formData)
    } else {
      addFestival(formData)
    }
    setShowForm(false)
    resetForm()
  }

  const handleEdit = (festival: Festival) => {
    setEditingFestival(festival)
    setFormData({
      name: festival.name,
      description: festival.description,
      season: festival.season,
      dayOfYear: festival.dayOfYear,
      duration: festival.duration,
      purpose: festival.purpose,
      activities: festival.activities,
      associatedDeities: festival.associatedDeities,
      traditions: festival.traditions,
      significance: festival.significance,
      celebrationCount: festival.celebrationCount,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this festival?')) {
      deleteFestival(id)
      if (selectedFestival?.id === id) {
        setSelectedFestival(null)
      }
    }
  }

  const addActivity = () => {
    if (newActivity.trim()) {
      setFormData({
        ...formData,
        activities: [...formData.activities, newActivity]
      })
      setNewActivity('')
    }
  }

  const removeActivity = (index: number) => {
    setFormData({
      ...formData,
      activities: formData.activities.filter((_, i) => i !== index)
    })
  }

  const addTradition = () => {
    if (newTradition.trim()) {
      setFormData({
        ...formData,
        traditions: [...formData.traditions, newTradition]
      })
      setNewTradition('')
    }
  }

  const removeTradition = (index: number) => {
    setFormData({
      ...formData,
      traditions: formData.traditions.filter((_, i) => i !== index)
    })
  }

  if (!currentReligion) return null

  const festivalsBySeason = seasons.map(season => ({
    season,
    festivals: currentReligion.festivals.filter(f => f.season === season)
  }))

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Festivals & Holy Days</h1>
          <p className="text-gray-400">Celebrate the sacred calendar of your faith</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Festival
        </motion.button>
      </div>

      {/* Festival Form Modal */}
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
                {editingFestival ? 'Edit Festival' : 'Create New Festival'}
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
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Season</label>
                    <select
                      value={formData.season}
                      onChange={(e) => setFormData({ ...formData, season: e.target.value as Season })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    >
                      {seasons.map((season) => (
                        <option key={season} value={season}>{season}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Day of Year (1-365)</label>
                    <input
                      type="number"
                      min="1"
                      max="365"
                      value={formData.dayOfYear}
                      onChange={(e) => setFormData({ ...formData, dayOfYear: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Duration (days)</label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    />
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
                  <label className="block text-sm font-medium mb-2">Activities</label>
                  <div className="space-y-2 mb-2">
                    {formData.activities.map((activity, index) => (
                      <div key={index} className="flex gap-2">
                        <span className="flex-1 px-3 py-2 bg-gray-800/50 rounded">{activity}</span>
                        <button
                          type="button"
                          onClick={() => removeActivity(index)}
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
                      value={newActivity}
                      onChange={(e) => setNewActivity(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addActivity())}
                      className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="Add an activity..."
                    />
                    <button
                      type="button"
                      onClick={addActivity}
                      className="px-4 py-2 bg-divine-600 hover:bg-divine-500 rounded-lg transition-colors"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Traditions</label>
                  <div className="space-y-2 mb-2">
                    {formData.traditions.map((tradition, index) => (
                      <div key={index} className="flex gap-2">
                        <span className="flex-1 px-3 py-2 bg-gray-800/50 rounded">{tradition}</span>
                        <button
                          type="button"
                          onClick={() => removeTradition(index)}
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
                      value={newTradition}
                      onChange={(e) => setNewTradition(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTradition())}
                      className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="Add a tradition..."
                    />
                    <button
                      type="button"
                      onClick={addTradition}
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
                    {editingFestival ? 'Update Festival' : 'Create Festival'}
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

      {/* Festivals by Season */}
      {currentReligion.festivals.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Festivals Yet</h3>
          <p className="text-gray-500">Create your first festival to mark sacred occasions</p>
        </div>
      ) : (
        <div className="space-y-8">
          {festivalsBySeason.map(({ season, festivals }) => (
            <div key={season}>
              <h2
                className="text-2xl font-bold mb-4 capitalize flex items-center gap-2"
                style={{ color: seasonColors[season] }}
              >
                {season}
                <span className="text-sm text-gray-400 font-normal">({festivals.length} festivals)</span>
              </h2>
              {festivals.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {festivals.map((festival, index) => (
                    <motion.div
                      key={festival.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass rounded-xl p-6 card-hover cursor-pointer"
                      style={{ borderLeft: `4px solid ${seasonColors[season]}` }}
                      onClick={() => setSelectedFestival(festival)}
                    >
                      <h3 className="text-xl font-bold mb-2" style={{ color: seasonColors[season] }}>
                        {festival.name}
                      </h3>
                      <p className="text-sm text-gray-400 mb-3">{festival.purpose}</p>

                      <div className="flex gap-2 mb-4">
                        <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          Day {festival.dayOfYear}
                        </span>
                        <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                          {festival.duration} day{festival.duration > 1 ? 's' : ''}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleEdit(festival)
                          }}
                          className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleDelete(festival.id)
                          }}
                          className="flex items-center justify-center px-3 py-2 bg-red-600 hover:bg-red-500 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 italic">No festivals in {season}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Festival Detail Modal */}
      <AnimatePresence>
        {selectedFestival && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
            onClick={() => setSelectedFestival(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2
                className="text-3xl font-bold mb-6"
                style={{ color: seasonColors[selectedFestival.season] }}
              >
                {selectedFestival.name}
              </h2>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-divine-300 mb-2">Purpose</h3>
                  <p className="text-gray-300">{selectedFestival.purpose}</p>
                </div>

                {selectedFestival.description && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Description</h3>
                    <p className="text-gray-300">{selectedFestival.description}</p>
                  </div>
                )}

                {selectedFestival.activities.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Activities</h3>
                    <ul className="space-y-1">
                      {selectedFestival.activities.map((activity, i) => (
                        <li key={i} className="text-gray-300">• {activity}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedFestival.traditions.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-divine-300 mb-2">Traditions</h3>
                    <ul className="space-y-1">
                      {selectedFestival.traditions.map((tradition, i) => (
                        <li key={i} className="text-gray-300">• {tradition}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Celebrated</h3>
                    <p className="text-xl font-bold">{selectedFestival.celebrationCount}×</p>
                  </div>
                  <div className="glass-dark rounded-lg p-4">
                    <h3 className="font-semibold text-divine-300 mb-1 text-sm">Significance</h3>
                    <p className="text-xl font-bold">{selectedFestival.significance}/10</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setSelectedFestival(null)}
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
