import React from 'react'
import { AlertTriangle, Clock, Users, ArrowRight } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function RecentErrors() {
  const { errors, setSelectedError } = useDashboard()

  // Get most recent errors, sorted by impact score
  const recentErrors = errors
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
    .slice(0, 5)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'bg-red-500'
      case 'investigating': return 'bg-yellow-500'
      case 'resolved': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'javascript': return '🔧'
      case 'network': return '🌐'
      case 'ui': return '🎨'
      case 'performance': return '⚡'
      default: return '❓'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent High-Impact Errors</h3>
        <button className="text-primary hover:text-primary/80 transition-colors text-sm font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentErrors.map((error) => (
          <div
            key={error.errorId}
            onClick={() => setSelectedError(error)}
            className="p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3">
                <div className="text-lg">{getTypeIcon(error.type)}</div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-sm group-hover:text-primary transition-colors">
                      {error.errorMessage}
                    </h4>
                    <span className={`w-2 h-2 rounded-full ${getStatusColor(error.status)}`}></span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-2 text-xs text-dark-muted">
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{new Date(error.timestamp).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users size={12} />
                      <span>{error.affectedUsers} users</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <AlertTriangle size={12} />
                      <span>Impact: {error.impactScore.toFixed(0)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <div className="text-right">
                  <div className="text-sm font-semibold">
                    {error.impactScore.toFixed(0)}
                  </div>
                  <div className="text-xs text-dark-muted">Impact Score</div>
                </div>
                <ArrowRight 
                  size={16} 
                  className="text-dark-muted group-hover:text-primary transition-colors" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}