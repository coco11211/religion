import { motion } from 'framer-motion'
import { Users, TrendingUp, TrendingDown, Globe } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'

export default function DemographicsView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)

  if (!currentReligion) return null

  const { demographics } = currentReligion

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold gradient-text mb-2">Demographics</h1>
        <p className="text-gray-400">Track the followers and reach of your faith</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-divine-300">Total Followers</h2>
            <Users className="w-8 h-8 text-divine-400" />
          </div>
          <p className="text-5xl font-bold gradient-text mb-2">
            {demographics.totalFollowers.toLocaleString()}
          </p>
          <div className="flex items-center gap-2">
            {demographics.growth >= 0 ? (
              <TrendingUp className="w-5 h-5 text-green-400" />
            ) : (
              <TrendingDown className="w-5 h-5 text-red-400" />
            )}
            <span className={`text-sm font-semibold ${demographics.growth >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {demographics.growth >= 0 ? '+' : ''}{demographics.growth.toFixed(2)}% growth
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-divine-300">Devotion Levels</h2>
            <Globe className="w-8 h-8 text-sacred-400" />
          </div>
          <div className="space-y-3">
            {demographics.devotionLevels.map((level, index) => (
              <div key={level.level}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-400 capitalize">{level.level}</span>
                  <span className="text-sm font-semibold">{level.percentage.toFixed(1)}%</span>
                </div>
                <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${level.percentage}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-divine-600 to-sacred-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Sects */}
      {currentReligion.sects.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-6"
        >
          <h2 className="text-2xl font-bold text-divine-300 mb-4">Sects & Denominations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentReligion.sects.map((sect, index) => (
              <motion.div
                key={sect.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-dark rounded-xl p-4"
              >
                <h3 className="text-lg font-semibold text-sacred-300 mb-2">{sect.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{sect.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-gray-500">Followers</p>
                    <p className="text-lg font-bold">{sect.followerCount.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Growth</p>
                    <p className="text-lg font-bold text-green-400">+{sect.growth.toFixed(1)}%</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-700">
                  <p className="text-xs text-gray-500 mb-1">Founded</p>
                  <p className="text-sm text-gray-300">Year {sect.foundedAt} - {sect.foundingReason}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Statistics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass rounded-2xl p-6"
      >
        <h2 className="text-2xl font-bold text-divine-300 mb-4">Key Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Deities</p>
            <p className="text-3xl font-bold text-divine-400">{currentReligion.deities.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Rituals</p>
            <p className="text-3xl font-bold text-sacred-400">{currentReligion.rituals.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Festivals</p>
            <p className="text-3xl font-bold text-blue-400">{currentReligion.festivals.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Doctrines</p>
            <p className="text-3xl font-bold text-green-400">{currentReligion.doctrines.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Sacred Texts</p>
            <p className="text-3xl font-bold text-purple-400">{currentReligion.sacredTexts.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Sects</p>
            <p className="text-3xl font-bold text-yellow-400">{currentReligion.sects.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Historical Events</p>
            <p className="text-3xl font-bold text-pink-400">{currentReligion.timeline.length}</p>
          </div>
          <div className="glass-dark rounded-lg p-4">
            <p className="text-sm text-gray-400 mb-1">Current Year</p>
            <p className="text-3xl font-bold text-indigo-400">{currentReligion.currentYear}</p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
