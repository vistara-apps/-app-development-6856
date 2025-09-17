import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts'
import { useDashboard } from '../../contexts/DashboardContext'

export default function ErrorsOverview() {
  const { errors } = useDashboard()

  // Group errors by type
  const errorsByType = errors.reduce((acc, error) => {
    acc[error.type] = (acc[error.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const data = Object.entries(errorsByType).map(([type, count]) => ({
    type: type.charAt(0).toUpperCase() + type.slice(1),
    count,
    impact: errors.filter(e => e.type === type).reduce((sum, e) => sum + e.impactScore, 0) / count
  }))

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Errors by Type</h3>
        <div className="text-sm text-dark-muted">Last 7 days</div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis 
              dataKey="type" 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <YAxis 
              stroke="#9CA3AF"
              fontSize={12}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(220, 13%, 14%)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Bar dataKey="count" fill="#3B82F6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/10">
        <div>
          <p className="text-sm text-dark-muted">Total Errors</p>
          <p className="text-xl font-semibold">{errors.length}</p>
        </div>
        <div>
          <p className="text-sm text-dark-muted">Avg Impact Score</p>
          <p className="text-xl font-semibold">
            {(errors.reduce((sum, e) => sum + e.impactScore, 0) / errors.length).toFixed(1)}
          </p>
        </div>
      </div>
    </div>
  )
}