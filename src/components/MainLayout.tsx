import { motion, AnimatePresence } from 'framer-motion'
import {
  Crown,
  Flame,
  Calendar,
  BookText,
  ScrollText,
  Users,
  Clock,
  LayoutDashboard,
  Menu,
  X,
  Download,
  Save,
  Home,
} from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { ViewMode } from '@/types'
import { useState } from 'react'

// Import view components
import OverviewView from './views/OverviewView'
import PantheonView from './views/PantheonView'
import RitualsView from './views/RitualsView'
import FestivalsView from './views/FestivalsView'
import DoctrinesView from './views/DoctrinesView'
import SacredTextsView from './views/SacredTextsView'
import DemographicsView from './views/DemographicsView'
import TimelineView from './views/TimelineView'

const navItems: { mode: ViewMode; icon: any; label: string }[] = [
  { mode: 'overview', icon: LayoutDashboard, label: 'Overview' },
  { mode: 'pantheon', icon: Crown, label: 'Pantheon' },
  { mode: 'rituals', icon: Flame, label: 'Rituals' },
  { mode: 'festivals', icon: Calendar, label: 'Festivals' },
  { mode: 'doctrines', icon: BookText, label: 'Doctrines' },
  { mode: 'texts', icon: ScrollText, label: 'Sacred Texts' },
  { mode: 'demographics', icon: Users, label: 'Demographics' },
  { mode: 'timeline', icon: Clock, label: 'Timeline' },
]

export default function MainLayout() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const viewMode = useReligionStore((state) => state.viewMode)
  const setViewMode = useReligionStore((state) => state.setViewMode)
  const setCurrentReligion = useReligionStore((state) => state.setCurrentReligion)
  const saveCurrentReligion = useReligionStore((state) => state.saveCurrentReligion)
  const exportCurrentReligion = useReligionStore((state) => state.exportCurrentReligion)

  const [sidebarOpen, setSidebarOpen] = useState(true)

  if (!currentReligion) return null

  const handleExport = async () => {
    try {
      const jsonData = await exportCurrentReligion()
      const blob = new Blob([jsonData], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${currentReligion.name.replace(/\s+/g, '-').toLowerCase()}.json`
      a.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Export failed:', error)
    }
  }

  const handleSave = async () => {
    await saveCurrentReligion()
  }

  const renderView = () => {
    switch (viewMode) {
      case 'overview':
        return <OverviewView />
      case 'pantheon':
        return <PantheonView />
      case 'rituals':
        return <RitualsView />
      case 'festivals':
        return <FestivalsView />
      case 'doctrines':
        return <DoctrinesView />
      case 'texts':
        return <SacredTextsView />
      case 'demographics':
        return <DemographicsView />
      case 'timeline':
        return <TimelineView />
      default:
        return <OverviewView />
    }
  }

  return (
    <div className="h-screen flex overflow-hidden">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            className="w-72 glass-dark border-r border-gray-700 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold gradient-text truncate">
                  {currentReligion.name}
                </h1>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors lg:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-gray-400 line-clamp-2">
                {currentReligion.description}
              </p>
              <div className="mt-4 flex gap-2 text-xs">
                <span className="px-2 py-1 bg-divine-900/30 text-divine-300 rounded">
                  Year {currentReligion.currentYear}
                </span>
                <span className="px-2 py-1 bg-sacred-900/30 text-sacred-300 rounded">
                  {currentReligion.demographics.totalFollowers.toLocaleString()} followers
                </span>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = viewMode === item.mode
                return (
                  <motion.button
                    key={item.mode}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setViewMode(item.mode)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-divine-600 text-white'
                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                )
              })}
            </nav>

            {/* Footer Actions */}
            <div className="p-4 border-t border-gray-700 space-y-2">
              <button
                onClick={handleSave}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg transition-colors"
              >
                <Save className="w-4 h-4" />
                <span className="font-medium">Save</span>
              </button>
              <button
                onClick={handleExport}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="font-medium">Export</span>
              </button>
              <button
                onClick={() => setCurrentReligion(null)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"
              >
                <Home className="w-4 h-4" />
                <span className="font-medium">Main Menu</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col">
        {/* Top Bar */}
        <div className="glass-dark border-b border-gray-700 px-6 py-4 flex items-center justify-between">
          {!sidebarOpen && (
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}
          <div className="flex-1" />
        </div>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={viewMode}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
