import React from 'react'
import { 
  Home, 
  AlertTriangle, 
  Play, 
  TrendingDown, 
  MessageSquare,
  Settings,
  BarChart3
} from 'lucide-react'
import { clsx } from 'clsx'

interface SidebarProps {
  currentView: string
  onViewChange: (view: string) => void
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'errors', label: 'Errors', icon: AlertTriangle },
  { id: 'sessions', label: 'Sessions', icon: Play },
  { id: 'funnels', label: 'Funnels', icon: TrendingDown },
  { id: 'campaigns', label: 'Recovery', icon: MessageSquare },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export default function Sidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <div className="w-64 bg-dark-surface border-r border-white/10 flex flex-col">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">RL</span>
          </div>
          <div>
            <h1 className="text-lg font-semibold">RescueLens</h1>
            <p className="text-xs text-dark-muted">UX Monitoring</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.id}>
                <button
                  onClick={() => onViewChange(item.id)}
                  className={clsx(
                    'w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    currentView === item.id
                      ? 'bg-primary text-white'
                      : 'text-dark-muted hover:text-dark-foreground hover:bg-white/5'
                  )}
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-white/10">
        <button className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-dark-muted hover:text-dark-foreground hover:bg-white/5 transition-colors">
          <Settings size={18} />
          <span>Settings</span>
        </button>
      </div>
    </div>
  )
}