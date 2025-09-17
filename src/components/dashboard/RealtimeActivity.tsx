import React, { useState, useEffect } from 'react'
import { Activity, Eye, AlertCircle, MousePointer } from 'lucide-react'

interface ActivityItem {
  id: string
  type: 'session' | 'error' | 'friction' | 'conversion'
  message: string
  timestamp: Date
  severity?: 'low' | 'medium' | 'high'
}

export default function RealtimeActivity() {
  const [activities, setActivities] = useState<ActivityItem[]>([])

  const generateActivity = (): ActivityItem => {
    const types = ['session', 'error', 'friction', 'conversion'] as const
    const type = types[Math.floor(Math.random() * types.length)]
    
    const messages = {
      session: ['New session started from Chrome/Desktop', 'User session resumed', 'Session ended after 15m'],
      error: ['JavaScript error on checkout page', 'Network timeout during payment', 'UI element not found'],
      friction: ['Rage clicks detected on form', 'User stuck on loading screen', 'Form abandonment detected'],
      conversion: ['User completed purchase', 'Newsletter signup', 'Account registration']
    }

    return {
      id: Math.random().toString(36),
      type,
      message: messages[type][Math.floor(Math.random() * messages[type].length)],
      timestamp: new Date(),
      severity: type === 'error' || type === 'friction' ? ['low', 'medium', 'high'][Math.floor(Math.random() * 3)] as any : undefined
    }
  }

  useEffect(() => {
    // Initial activities
    const initial = Array.from({ length: 5 }, generateActivity)
    setActivities(initial)

    // Add new activities periodically
    const interval = setInterval(() => {
      setActivities(prev => {
        const newActivity = generateActivity()
        const updated = [newActivity, ...prev].slice(0, 10)
        return updated
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const getIcon = (type: string) => {
    switch (type) {
      case 'session': return <Eye size={16} className="text-blue-400" />
      case 'error': return <AlertCircle size={16} className="text-red-400" />
      case 'friction': return <MousePointer size={16} className="text-yellow-400" />
      case 'conversion': return <Activity size={16} className="text-green-400" />
      default: return <Activity size={16} className="text-gray-400" />
    }
  }

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-blue-500'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Real-time Activity</h3>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-dark-muted">Live</span>
        </div>
      </div>

      <div className="space-y-3 max-h-64 overflow-y-auto">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 animate-fade-in">
            <div className="flex-shrink-0 mt-0.5">
              {getIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{activity.message}</p>
              <div className="flex items-center space-x-2 mt-1">
                <p className="text-xs text-dark-muted">
                  {activity.timestamp.toLocaleTimeString()}
                </p>
                {activity.severity && (
                  <span className={`w-2 h-2 rounded-full ${getSeverityColor(activity.severity)}`}></span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}