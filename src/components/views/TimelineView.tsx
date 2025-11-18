import { motion } from 'framer-motion'
import { Clock, Zap, BookOpen, AlertTriangle, TrendingUp, TrendingDown, Sparkles } from 'lucide-react'
import { useReligionStore } from '@/store/religionStore'
import type { TimelineEvent } from '@/types'

const eventIcons: Record<TimelineEvent['type'], any> = {
  founding: Sparkles,
  revelation: Zap,
  schism: AlertTriangle,
  reform: BookOpen,
  miracle: Sparkles,
  persecution: AlertTriangle,
  expansion: TrendingUp,
  decline: TrendingDown,
  custom: Clock,
}

const eventColors: Record<TimelineEvent['type'], string> = {
  founding: '#a855f7',
  revelation: '#f59e0b',
  schism: '#ef4444',
  reform: '#3b82f6',
  miracle: '#fbbf24',
  persecution: '#dc2626',
  expansion: '#10b981',
  decline: '#f97316',
  custom: '#6b7280',
}

export default function TimelineView() {
  const currentReligion = useReligionStore((state) => state.currentReligion)

  if (!currentReligion) return null

  const sortedEvents = [...currentReligion.timeline].sort((a, b) => b.year - a.year)

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold gradient-text mb-2">Historical Timeline</h1>
        <p className="text-gray-400">Chronicle the evolution of your faith through the ages</p>
      </div>

      {/* Current Year Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-6 mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-divine-300">Year {currentReligion.currentYear}</h2>
            <p className="text-gray-400 mt-1">{currentReligion.timeline.length} events recorded</p>
          </div>
          <Clock className="w-12 h-12 text-divine-400 animate-pulse" />
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="space-y-4">
        {sortedEvents.map((event, index) => {
          const Icon = eventIcons[event.type]
          const color = eventColors[event.type]

          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="glass rounded-xl p-6 card-hover"
              style={{ borderLeft: `4px solid ${color}` }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color }} />
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-xl font-bold" style={{ color }}>
                        {event.title}
                      </h3>
                      <p className="text-sm text-gray-400 capitalize">{event.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-semibold text-divine-300">Year {event.year}</p>
                      <p className="text-xs text-gray-500">
                        {currentReligion.currentYear - event.year} years ago
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-300 mb-3">{event.description}</p>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">Impact:</span>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < Math.abs(event.impact)
                              ? event.impact >= 0
                                ? 'bg-green-400'
                                : 'bg-red-400'
                              : 'bg-gray-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold" style={{ color }}>
                      {event.impact >= 0 ? '+' : ''}{event.impact}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {sortedEvents.length === 0 && (
        <div className="glass rounded-2xl p-12 text-center">
          <Clock className="w-16 h-16 mx-auto mb-4 text-gray-600" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No Events Yet</h3>
          <p className="text-gray-500">Advance time to watch history unfold</p>
        </div>
      )}
    </div>
  )
}
