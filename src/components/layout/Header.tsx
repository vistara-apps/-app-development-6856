import React from 'react'
import { Bell, Search, User, RefreshCw } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function Header() {
  const { refreshData, isLoading } = useDashboard()

  return (
    <header className="h-16 bg-dark-surface border-b border-white/10 flex items-center justify-between px-6">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-muted" size={18} />
          <input
            type="text"
            placeholder="Search sessions, errors, or users..."
            className="pl-10 pr-4 py-2 bg-dark-background border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary w-80"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={refreshData}
          disabled={isLoading}
          className="p-2 text-dark-muted hover:text-dark-foreground transition-colors"
        >
          <RefreshCw className={`${isLoading ? 'animate-spin' : ''}`} size={18} />
        </button>
        
        <button className="p-2 text-dark-muted hover:text-dark-foreground transition-colors relative">
          <Bell size={18} />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
        </button>

        <div className="flex items-center space-x-3">
          <div className="text-right">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-dark-muted">Admin</p>
          </div>
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <User size={16} className="text-white" />
          </div>
        </div>
      </div>
    </header>
  )
}