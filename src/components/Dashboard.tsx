import React from 'react'
import { useDashboard } from '../contexts/DashboardContext'
import MetricsCards from './dashboard/MetricsCards'
import ErrorsOverview from './dashboard/ErrorsOverview'
import RealtimeActivity from './dashboard/RealtimeActivity'
import ConversionMetrics from './dashboard/ConversionMetrics'
import RecentErrors from './dashboard/RecentErrors'
import SessionsChart from './dashboard/SessionsChart'

export default function Dashboard() {
  const { isLoading } = useDashboard()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Dashboard</h1>
          <p className="text-dark-muted mt-1">Real-time UX monitoring and insights</p>
        </div>
      </div>

      <MetricsCards />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ErrorsOverview />
        <RealtimeActivity />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SessionsChart />
        </div>
        <ConversionMetrics />
      </div>

      <RecentErrors />
    </div>
  )
}