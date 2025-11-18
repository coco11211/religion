import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, BookOpen, Upload } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import { dbOperations } from '@/db/database'

export default function WelcomeScreen() {
  const [showNewReligion, setShowNewReligion] = useState(false)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [savedReligions, setSavedReligions] = useState<any[]>([])
  const [showLoadMenu, setShowLoadMenu] = useState(false)

  const createNewReligion = useReligionStore((state) => state.createNewReligion)
  const loadReligion = useReligionStore((state) => state.loadReligion)
  const importReligion = useReligionStore((state) => state.importReligion)

  const handleCreate = () => {
    if (name.trim()) {
      createNewReligion(name, description)
    }
  }

  const handleShowLoad = async () => {
    const religions = await dbOperations.getAllReligions()
    setSavedReligions(religions)
    setShowLoadMenu(true)
  }

  const handleLoad = (id: string) => {
    loadReligion(id)
  }

  const handleImport = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async (e: any) => {
      const file = e.target.files[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = async (event) => {
          try {
            await importReligion(event.target?.result as string)
          } catch (error) {
            console.error('Import failed:', error)
          }
        }
        reader.readAsText(file)
      }
    }
    input.click()
  }

  if (showLoadMenu) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-8 max-w-2xl w-full"
        >
          <h2 className="text-3xl font-bold gradient-text mb-6">Load Religion</h2>
          {savedReligions.length === 0 ? (
            <p className="text-gray-400 mb-4">No saved religions found.</p>
          ) : (
            <div className="space-y-3 mb-6">
              {savedReligions.map((religion) => (
                <motion.button
                  key={religion.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleLoad(religion.id)}
                  className="w-full glass-dark rounded-xl p-4 text-left hover:bg-divine-900/20 transition-all"
                >
                  <h3 className="text-xl font-semibold text-divine-300">{religion.name}</h3>
                  <p className="text-sm text-gray-400 mt-1">{religion.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Year {religion.currentYear} • {religion.deities.length} Deities • {religion.demographics.totalFollowers.toLocaleString()} Followers
                  </p>
                </motion.button>
              ))}
            </div>
          )}
          <button
            onClick={() => setShowLoadMenu(false)}
            className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
          >
            Back
          </button>
        </motion.div>
      </div>
    )
  }

  if (showNewReligion) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass rounded-3xl p-8 max-w-md w-full"
        >
          <h2 className="text-3xl font-bold gradient-text mb-6">Create New Religion</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 transition-colors"
                placeholder="The Path of Eternal Light"
                autoFocus
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500 transition-colors resize-none"
                rows={3}
                placeholder="A brief description of your religion..."
              />
            </div>
            <div className="flex gap-3 pt-4">
              <button
                onClick={handleCreate}
                disabled={!name.trim()}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Create
              </button>
              <button
                onClick={() => setShowNewReligion(false)}
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          className="inline-block mb-8"
        >
          <Sparkles className="w-24 h-24 text-divine-400" />
        </motion.div>

        <h1 className="text-6xl font-bold gradient-text mb-4">
          Virtual Religion Builder
        </h1>
        <p className="text-xl text-gray-400 mb-12">
          Create intricate belief systems with evolving doctrines, divine pantheons, and rich cultural traditions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowNewReligion(true)}
            className="glass p-6 rounded-xl hover:bg-divine-900/20 transition-all group"
          >
            <Sparkles className="w-12 h-12 mx-auto mb-3 text-divine-400 group-hover:animate-pulse" />
            <h3 className="text-lg font-semibold mb-2">New Religion</h3>
            <p className="text-sm text-gray-400">Start from scratch</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShowLoad}
            className="glass p-6 rounded-xl hover:bg-sacred-900/20 transition-all group"
          >
            <BookOpen className="w-12 h-12 mx-auto mb-3 text-sacred-400 group-hover:animate-pulse" />
            <h3 className="text-lg font-semibold mb-2">Load Religion</h3>
            <p className="text-sm text-gray-400">Continue your work</p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleImport}
            className="glass p-6 rounded-xl hover:bg-green-900/20 transition-all group"
          >
            <Upload className="w-12 h-12 mx-auto mb-3 text-green-400 group-hover:animate-pulse" />
            <h3 className="text-lg font-semibold mb-2">Import</h3>
            <p className="text-sm text-gray-400">Load from file</p>
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
