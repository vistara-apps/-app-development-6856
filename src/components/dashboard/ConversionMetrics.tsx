import React from 'react'
import { TrendingUp, Target, Zap, ArrowUpRight } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function ConversionMetrics() {
  const { campaigns } = useDashboard()

  const totalRecovered = campaigns.reduce((sum, campaign) => sum + campaign.recoveredUsers, 0)
  const totalTargeted = campaigns.reduce((sum, campaign) => sum + campaign.targetUsers, 0)
  const avgLift = campaigns.reduce((sum, campaign) => sum + campaign.conversionLift, 0) / campaigns.length

  const metrics = [
    {
      label: 'Recovery Rate',
      value: `${((totalRecovered / totalTargeted) * 100).toFixed(1)}%`,
      icon: Target,
      color: 'text-green-400'
    },
    {
      label: 'Avg Conv. Lift',
      value: `${avgLift.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-blue-400'
    },
    {
      label: 'Active Campaigns',
      value: campaigns.filter(c => c.status === 'active').length,
      icon: Zap,
      color: 'text-accent'
    }
  ]

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recovery Performance</h3>
        <button className="text-primary hover:text-primary/80 transition-colors">
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="space-y-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-opacity-20 ${metric.color.replace('text-', 'bg-')}`}>
                  <Icon className={metric.color} size={16} />
                </div>
                <span className="text-sm text-dark-muted">{metric.label}</span>
              </div>
              <span className="text-lg font-semibold">{metric.value}</span>
            </div>
          )
        })}
      </div>

      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-dark-muted">Total Recovered</span>
          <span className="font-semibold">{totalRecovered} users</span>
        </div>
      </div>
    </div>
  )
}