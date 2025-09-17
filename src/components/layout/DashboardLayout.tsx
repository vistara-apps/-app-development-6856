import React, { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import Dashboard from '../Dashboard'
import ErrorDetails from '../errors/ErrorDetails'
import SessionReplay from '../sessions/SessionReplay'
import FunnelAnalysis from '../funnels/FunnelAnalysis'
import RecoveryCampaigns from '../campaigns/RecoveryCampaigns'
import { useDashboard } from '../../contexts/DashboardContext'

type View = 'dashboard' | 'errors' | 'sessions' | 'funnels' | 'campaigns'

export default function DashboardLayout() {
  const [currentView, setCurrentView] = useState<View>('dashboard')
  const { selectedError, selectedSession } = useDashboard()

  const renderContent = () => {
    if (selectedError) {
      return <ErrorDetails />
    }
    if (selectedSession) {
      return <SessionReplay />
    }

    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'errors':
        return <ErrorDetails />
      case 'sessions':
        return <SessionReplay />
      case 'funnels':
        return <FunnelAnalysis />
      case 'campaigns':
        return <RecoveryCampaigns />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-dark-background text-dark-foreground">
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  )
}