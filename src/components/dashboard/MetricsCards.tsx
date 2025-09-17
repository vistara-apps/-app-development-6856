import React from 'react'
import { TrendingUp, TrendingDown, AlertTriangle, Users, Target, Zap } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function MetricsCards() {
  const { sessions, errors, users } = useDashboard()

  const metrics = [
    {
      title: 'Active Sessions',
      value: sessions.filter(s => {
        const sessionTime = new Date(s.timestampStart).getTime()
        const now = Date.now()
        return now - sessionTime < 24 * 60 * 60 * 1000 // Last 24 hours
      }).length.toLocaleString(),
      change: '+12.5%',
      trend: 'up',
      icon: Users,
      color: 'text-green-400'
    },
    {
      title: 'Error Rate',
      value: `${((errors.length / sessions.length) * 100).toFixed(1)}%`,
      change: '-8.2%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'text-red-400'
    },
    {
      title: 'Conversion Rate',
      value: '67.5%',
      change: '+5.1%',
      trend: 'up',
      icon: Target,
      color: 'text-blue-400'
    },
    {
      title: 'Recovery Rate',
      value: '23.8%',
      change: '+15.3%',
      trend: 'up',
      icon: Zap,
      color: 'text-accent'
    }
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const Icon = metric.icon
        const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown
        
        return (
          <div key={index} className="card p-6">
            <div className="flex items-center justify-between">
              <div className={`p-2 rounded-lg bg-opacity-20 ${metric.color.replace('text-', 'bg-')}`}>
                <Icon className={metric.color} size={20} />
              </div>
              <div className={`flex items-center space-x-1 text-sm ${
                metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
              }`}>
                <TrendIcon size={16} />
                <span>{metric.change}</span>
              </div>
            </div>
            <div className="mt-4">
              <h3 className="text-2xl font-semibold">{metric.value}</h3>
              <p className="text-dark-muted text-sm mt-1">{metric.title}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}