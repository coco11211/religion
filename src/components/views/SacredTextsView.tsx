import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Edit2, Trash2, ScrollText } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { SacredText } from '@/types'

const textTypes = ['scripture', 'prayer', 'hymn', 'prophecy', 'myth', 'law', 'wisdom'] as const

export default function SacredTextsView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const addSacredText = useReligionStore((state) => state.addSacredText)
  const updateSacredText = useReligionStore((state) => state.updateSacredText)
  const deleteSacredText = useReligionStore((state) => state.deleteSacredText)

  const [showForm, setShowForm] = useState(false)
  const [editingText, setEditingText] = useState<SacredText | null>(null)
  const [selectedText, setSelectedText] = useState<SacredText | null>(null)

  const [formData, setFormData] = useState({
    title: '',
    type: 'scripture' as typeof textTypes[number],
    content: '',
    author: '',
    dateWritten: 0,
    significance: 5,
    associatedDeities: [] as string[],
    relatedDoctrines: [] as string[],
  })

  const resetForm = () => {
    setFormData({
      title: '',
      type: 'scripture',
      content: '',
      author: '',
      dateWritten: 0,
      significance: 5,
      associatedDeities: [],
      relatedDoctrines: [],
    })
    setEditingText(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (editingText) {
      updateSacredText(editingText.id, formData)
    } else {
      addSacredText(formData)
    }
    setShowForm(false)
    resetForm()
  }

  const handleEdit = (text: SacredText) => {
    setEditingText(text)
    setFormData({
      title: text.title,
      type: text.type,
      content: text.content,
      author: text.author || '',
      dateWritten: text.dateWritten,
      significance: text.significance,
      associatedDeities: text.associatedDeities,
      relatedDoctrines: text.relatedDoctrines,
    })
    setShowForm(true)
  }

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this sacred text?')) {
      deleteSacredText(id)
      if (selectedText?.id === id) {
        setSelectedText(null)
      }
    }
  }

  if (!currentReligion) return null

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold gradient-text mb-2">Sacred Texts</h1>
          <p className="text-gray-400">Chronicle the holy writings and revelations</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Text
        </motion.button>
      </div>

      {/* Sacred Text Form Modal */}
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
                {editingText ? 'Edit Sacred Text' : 'Create New Sacred Text'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Title</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    >
                      {textTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Author</label>
                    <input
                      type="text"
                      value={formData.author}
                      onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                      placeholder="Unknown"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Content</label>
                  <textarea
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 resize-none font-serif"
                    rows={10}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Year Written</label>
                    <input
                      type="number"
                      value={formData.dateWritten}
                      onChange={(e) => setFormData({ ...formData, dateWritten: parseInt(e.target.value) || 0 })}
                      className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
                    />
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
                    <div className="text-center text-xl font-bold text-divine-400">{formData.significance}</div>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold"
                  >
                    {editingText ? 'Update Text' : 'Create Text'}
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

      {/* Sacred Texts Grid */}
      {currentReligion.sacredTexts.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <ScrollText className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Sacred Texts Yet</h3>
          <p className="text-gray-500">Create your first sacred text to preserve divine wisdom</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentReligion.sacredTexts.map((text, index) => (
            <motion.div
              key={text.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass rounded-xl p-6 card-hover cursor-pointer"
              onClick={() => setSelectedText(text)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-divine-300 mb-1">{text.title}</h3>
                  <p className="text-sm text-gray-400">{text.author || 'Unknown Author'}</p>
                </div>
                <ScrollText className="w-6 h-6 text-sacred-400" />
              </div>

              <div className="flex gap-2 mb-3">
                <span className="px-2 py-1 bg-sacred-900/30 text-sacred-300 rounded text-xs capitalize">
                  {text.type}
                </span>
                {text.dateWritten > 0 && (
                  <span className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs">
                    Year {text.dateWritten}
                  </span>
                )}
              </div>

              <p className="text-sm text-gray-300 mb-4 line-clamp-3 font-serif italic">
                {text.content}
              </p>

              <div className="flex gap-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEdit(text)
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <Edit2 className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDelete(text.id)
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

      {/* Sacred Text Detail Modal */}
      <AnimatePresence>
        {selectedText && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-40 p-4"
            onClick={() => setSelectedText(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass rounded-2xl p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold text-divine-300 mb-2">{selectedText.title}</h2>
                <p className="text-gray-400">{selectedText.author || 'Unknown Author'}</p>
                <div className="flex gap-2 mt-3">
                  <span className="px-3 py-1 bg-sacred-900/30 text-sacred-300 rounded capitalize">
                    {selectedText.type}
                  </span>
                  {selectedText.dateWritten > 0 && (
                    <span className="px-3 py-1 bg-gray-700 text-gray-300 rounded">
                      Year {selectedText.dateWritten}
                    </span>
                  )}
                  <span className="px-3 py-1 bg-divine-900/30 text-divine-300 rounded">
                    Significance: {selectedText.significance}/10
                  </span>
                </div>
              </div>

              <div className="glass-dark rounded-xl p-6 mb-6">
                <p className="text-gray-200 font-serif whitespace-pre-wrap leading-relaxed">
                  {selectedText.content}
                </p>
              </div>

              <button
                onClick={() => setSelectedText(null)}
                className="w-full px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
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
