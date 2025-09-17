import React, { useState } from 'react'
import { Plus, Mail, MessageSquare, Smartphone, TrendingUp, Users, Play, Pause } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function RecoveryCampaigns() {
  const { campaigns } = useDashboard()
  const [showCreateModal, setShowCreateModal] = useState(false)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail size={16} />
      case 'popup': return <MessageSquare size={16} />
      case 'sms': return <Smartphone size={16} />
      default: return <MessageSquare size={16} />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-green-400 bg-green-500/20'
      case 'paused': return 'text-yellow-400 bg-yellow-500/20'
      case 'completed': return 'text-blue-400 bg-blue-500/20'
      default: return 'text-gray-400 bg-gray-500/20'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Recovery Campaigns</h1>
          <p className="text-dark-muted mt-1">Proactive user re-engagement and conversion recovery</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus size={16} />
          <span>Create Campaign</span>
        </button>
      </div>

      {/* Campaign Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <MessageSquare className="text-blue-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Active Campaigns</h3>
              <p className="text-dark-muted text-sm">Currently running</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">
            {campaigns.filter(c => c.status === 'active').length}
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-green-500/20">
              <Users className="text-green-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Users Recovered</h3>
              <p className="text-dark-muted text-sm">This month</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">
            {campaigns.reduce((sum, c) => sum + c.recoveredUsers, 0)}
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-accent/20">
              <TrendingUp className="text-accent" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Avg Recovery Rate</h3>
              <p className="text-dark-muted text-sm">Across all campaigns</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">
            {(campaigns.reduce((sum, c) => sum + (c.recoveredUsers / c.targetUsers), 0) / campaigns.length * 100).toFixed(1)}%
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-purple-500/20">
              <TrendingUp className="text-purple-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Conversion Lift</h3>
              <p className="text-dark-muted text-sm">Average improvement</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">
            {(campaigns.reduce((sum, c) => sum + c.conversionLift, 0) / campaigns.length).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Campaigns List */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-6">All Campaigns</h3>
        
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <div key={campaign.id} className="p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    {getTypeIcon(campaign.type)}
                  </div>
                  <div>
                    <h4 className="font-semibold">{campaign.name}</h4>
                    <p className="text-sm text-dark-muted mt-1">{campaign.triggerCondition}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className="text-lg font-semibold">{campaign.recoveredUsers}</div>
                    <div className="text-xs text-dark-muted">Recovered</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold">{campaign.targetUsers}</div>
                    <div className="text-xs text-dark-muted">Targeted</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-semibold text-green-400">+{campaign.conversionLift}%</div>
                    <div className="text-xs text-dark-muted">Conv. Lift</div>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(campaign.status)}`}>
                    {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    {campaign.status === 'active' ? (
                      <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <Pause size={16} />
                      </button>
                    ) : (
                      <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <Play size={16} />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-4 gap-4">
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-sm font-medium">Recovery Rate</div>
                  <div className="text-lg font-semibold">
                    {((campaign.recoveredUsers / campaign.targetUsers) * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-sm font-medium">Campaign Type</div>
                  <div className="text-lg font-semibold capitalize">{campaign.type}</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-sm font-medium">Duration</div>
                  <div className="text-lg font-semibold">7 days</div>
                </div>
                <div className="p-3 bg-white/5 rounded-lg">
                  <div className="text-sm font-medium">ROI</div>
                  <div className="text-lg font-semibold text-green-400">3.2x</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="card p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Create Recovery Campaign</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Campaign Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., Cart Abandonment Recovery"
                  className="w-full px-3 py-2 bg-dark-background border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Campaign Type</label>
                <select className="w-full px-3 py-2 bg-dark-background border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary">
                  <option value="email">Email Campaign</option>
                  <option value="popup">In-App Popup</option>
                  <option value="sms">SMS Campaign</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Trigger Condition</label>
                <select className="w-full px-3 py-2 bg-dark-background border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary">
                  <option value="cart-abandonment">Cart Abandonment</option>
                  <option value="form-abandonment">Form Abandonment</option>
                  <option value="error-encountered">Error Encountered</option>
                  <option value="session-timeout">Session Timeout</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Message Template</label>
                <textarea 
                  placeholder="Enter your recovery message..."
                  rows={3}
                  className="w-full px-3 py-2 bg-dark-background border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3 mt-6">
              <button className="btn-primary flex-1">Create Campaign</button>
              <button 
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}