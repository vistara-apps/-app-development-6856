import React from 'react'
import { ArrowLeft, Clock, Users, AlertTriangle, ExternalLink, Play } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function ErrorDetails() {
  const { selectedError, setSelectedError, sessions, setSelectedSession } = useDashboard()

  if (!selectedError) {
    return (
      <div className="card p-8 text-center">
        <AlertTriangle className="mx-auto mb-4 text-dark-muted" size={48} />
        <h3 className="text-lg font-semibold mb-2">No Error Selected</h3>
        <p className="text-dark-muted">Select an error from the dashboard to view details.</p>
      </div>
    )
  }

  const relatedSessions = sessions.filter(s => s.sessionId === selectedError.sessionId)
  const relatedSession = relatedSessions[0]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new': return 'text-red-400'
      case 'investigating': return 'text-yellow-400'
      case 'resolved': return 'text-green-400'
      default: return 'text-gray-400'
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
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSelectedError(null)}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-semibold">Error Details</h1>
          <p className="text-dark-muted">Investigate and resolve UX issues</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Error Overview */}
          <div className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(selectedError.type)}</div>
                <div>
                  <h3 className="text-lg font-semibold">{selectedError.errorMessage}</h3>
                  <p className="text-dark-muted capitalize">{selectedError.type} Error</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedError.status)} bg-opacity-20`}>
                {selectedError.status.charAt(0).toUpperCase() + selectedError.status.slice(1)}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-semibold">{selectedError.impactScore.toFixed(0)}</div>
                <div className="text-sm text-dark-muted">Impact Score</div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-semibold">{selectedError.affectedUsers}</div>
                <div className="text-sm text-dark-muted">Affected Users</div>
              </div>
              <div className="text-center p-3 bg-white/5 rounded-lg">
                <div className="text-2xl font-semibold">
                  {new Date(selectedError.timestamp).toLocaleDateString()}
                </div>
                <div className="text-sm text-dark-muted">First Seen</div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Stack Trace</h4>
                <pre className="bg-dark-background p-4 rounded-lg text-sm overflow-x-auto border border-white/10">
                  <code>{selectedError.stackTrace}</code>
                </pre>
              </div>
            </div>
          </div>

          {/* Related Session */}
          {relatedSession && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold mb-4">Related Session</h3>
              <div className="bg-white/5 p-4 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Session {relatedSession.sessionId}</h4>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-dark-muted">
                      <span>{relatedSession.browser} on {relatedSession.deviceType}</span>
                      <span>{Math.floor(relatedSession.duration / 60)}m duration</span>
                      <span>{relatedSession.pageViews} page views</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedSession(relatedSession)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Play size={16} />
                    <span>Replay Session</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Actions Sidebar */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Actions</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary">
                Start Investigation
              </button>
              <button className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                Mark as Resolved
              </button>
              <button className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                Create Recovery Campaign
              </button>
              <button className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors flex items-center justify-center space-x-2">
                <ExternalLink size={16} />
                <span>Open in IDE</span>
              </button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Error Timeline</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="text-sm">
                  <div className="font-medium">Error first detected</div>
                  <div className="text-dark-muted">{new Date(selectedError.timestamp).toLocaleString()}</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <div className="text-sm">
                  <div className="font-medium">Investigation started</div>
                  <div className="text-dark-muted">Pending</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-gray-500 rounded-full"></div>
                <div className="text-sm">
                  <div className="font-medium">Resolution deployed</div>
                  <div className="text-dark-muted">Pending</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}