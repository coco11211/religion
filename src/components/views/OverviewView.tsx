import { motion } from 'framer-motion'
import { useReligionStore } from '@/store/religionStore'
import { Crown, Flame, Calendar, BookText, Users, TrendingUp, Zap } from 'lucide-react'
import { useState } from 'react'

export default function OverviewView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)
  const advanceTime = useReligionStore((state) => state.advanceTime)
  const [yearsToAdvance, setYearsToAdvance] = useState(1)

  if (!currentReligion) return null

  const handleAdvanceTime = () => {
    advanceTime(yearsToAdvance)
  }

  const stats = [
    {
      label: 'Deities',
      value: currentReligion.deities.length,
      icon: Crown,
      color: 'text-divine-400',
      bg: 'bg-divine-900/20',
    },
    {
      label: 'Rituals',
      value: currentReligion.rituals.length,
      icon: Flame,
      color: 'text-orange-400',
      bg: 'bg-orange-900/20',
    },
    {
      label: 'Festivals',
      value: currentReligion.festivals.length,
      icon: Calendar,
      color: 'text-blue-400',
      bg: 'bg-blue-900/20',
    },
    {
      label: 'Doctrines',
      value: currentReligion.doctrines.length,
      icon: BookText,
      color: 'text-green-400',
      bg: 'bg-green-900/20',
    },
    {
      label: 'Followers',
      value: currentReligion.demographics.totalFollowers.toLocaleString(),
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-purple-900/20',
    },
    {
      label: 'Growth Rate',
      value: `${currentReligion.demographics.growth.toFixed(1)}%`,
      icon: TrendingUp,
      color: currentReligion.demographics.growth >= 0 ? 'text-emerald-400' : 'text-red-400',
      bg: currentReligion.demographics.growth >= 0 ? 'bg-emerald-900/20' : 'bg-red-900/20',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold gradient-text mb-2">
          {currentReligion.name}
        </h1>
        <p className="text-lg text-gray-400">{currentReligion.description}</p>
      </div>

      {/* Time Control */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-divine-300">
              Year {currentReligion.currentYear}
            </h2>
            <p className="text-sm text-gray-400">Advance time to see your religion evolve</p>
          </div>
          <Zap className="w-8 h-8 text-yellow-400 animate-pulse" />
        </div>

        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium mb-2">Years to advance</label>
            <input
              type="number"
              min="1"
              max="1000"
              value={yearsToAdvance}
              onChange={(e) => setYearsToAdvance(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:border-divine-500"
            />
          </div>
          <button
            onClick={handleAdvanceTime}
            className="px-6 py-2 bg-gradient-to-r from-divine-600 to-sacred-600 hover:from-divine-500 hover:to-sacred-500 rounded-lg font-semibold transition-all"
          >
            Advance Time
          </button>
        </div>

        {/* Quick time buttons */}
        <div className="flex gap-2 mt-4">
          {[1, 10, 50, 100].map((years) => (
            <button
              key={years}
              onClick={() => {
                setYearsToAdvance(years)
                advanceTime(years)
              }}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm transition-colors"
            >
              +{years} {years === 1 ? 'year' : 'years'}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass rounded-xl p-6 ${stat.bg} card-hover`}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className={`w-8 h-8 ${stat.color}`} />
                <span className="text-3xl font-bold">{stat.value}</span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium">{stat.label}</h3>
            </motion.div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold mb-4 text-divine-300">Recent History</h2>
        <div className="space-y-3">
          {currentReligion.timeline
            .slice(-5)
            .reverse()
            .map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark rounded-lg p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="font-semibold text-divine-200">{event.title}</h3>
                    <p className="text-sm text-gray-400 mt-1">{event.description}</p>
                  </div>
                  <span className="px-3 py-1 bg-divine-900/30 text-divine-300 rounded text-sm whitespace-nowrap ml-4">
                    Year {event.year}
                  </span>
                </div>
              </motion.div>
            ))}
          {currentReligion.timeline.length === 0 && (
            <p className="text-gray-500 text-center py-8">No events yet. Advance time to see history unfold.</p>
          )}
        </div>
      </motion.div>

      {/* Top Deities */}
      {currentReligion.deities.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-2xl font-bold mb-4 text-divine-300">Most Influential Deities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentReligion.deities
              .sort((a, b) => b.influence - a.influence)
              .slice(0, 6)
              .map((deity, index) => (
                <motion.div
                  key={deity.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass-dark rounded-lg p-4 card-hover"
                  style={{ borderLeft: `4px solid ${deity.color}` }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-2xl"
                      style={{ backgroundColor: `${deity.color}20`, color: deity.color }}
                    >
                      {deity.symbol}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold">{deity.name}</h3>
                      <p className="text-xs text-gray-400">{deity.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-400">Influence</span>
                    <span className="text-sm font-semibold" style={{ color: deity.color }}>
                      {deity.influence.toFixed(0)}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${deity.influence}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: deity.color }}
                    />
                  </div>
                </motion.div>
              ))}
          </div>
        </motion.div>
      )}
    </div>
  )
}
