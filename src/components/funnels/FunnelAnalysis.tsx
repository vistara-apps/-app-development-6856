import React, { useState } from 'react'
import { TrendingDown, Users, AlertTriangle, ArrowRight, BarChart3 } from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function FunnelAnalysis() {
  const { funnels } = useDashboard()
  const [selectedFunnel, setSelectedFunnel] = useState(funnels[0])

  if (!selectedFunnel) {
    return (
      <div className="card p-8 text-center">
        <BarChart3 className="mx-auto mb-4 text-dark-muted" size={48} />
        <h3 className="text-lg font-semibold mb-2">No Funnels Available</h3>
        <p className="text-dark-muted">Create conversion funnels to analyze user journeys.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Conversion Funnel Analysis</h1>
          <p className="text-dark-muted mt-1">Identify and fix conversion bottlenecks</p>
        </div>
        <select 
          value={selectedFunnel.id}
          onChange={(e) => {
            const funnel = funnels.find(f => f.id === e.target.value)
            if (funnel) setSelectedFunnel(funnel)
          }}
          className="px-4 py-2 bg-dark-surface border border-white/10 rounded-lg text-sm focus:outline-none focus:border-primary"
        >
          {funnels.map(funnel => (
            <option key={funnel.id} value={funnel.id}>{funnel.name}</option>
          ))}
        </select>
      </div>

      {/* Funnel Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-blue-500/20">
              <Users className="text-blue-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Total Users</h3>
              <p className="text-dark-muted text-sm">Entered funnel</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">{selectedFunnel.steps[0].users.toLocaleString()}</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-green-500/20">
              <TrendingDown className="text-green-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Conversion Rate</h3>
              <p className="text-dark-muted text-sm">End-to-end</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">{selectedFunnel.conversionRate}%</p>
        </div>

        <div className="card p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 rounded-lg bg-red-500/20">
              <AlertTriangle className="text-red-400" size={20} />
            </div>
            <div>
              <h3 className="font-semibold">Drop-off Points</h3>
              <p className="text-dark-muted text-sm">Critical stages</p>
            </div>
          </div>
          <p className="text-2xl font-semibold">{selectedFunnel.dropOffPoints.length}</p>
        </div>
      </div>

      {/* Funnel Visualization */}
      <div className="card p-6">
        <h3 className="text-lg font-semibold mb-6">Funnel Steps</h3>
        
        <div className="space-y-4">
          {selectedFunnel.steps.map((step, index) => {
            const isDropOff = selectedFunnel.dropOffPoints.includes(index)
            const nextStep = selectedFunnel.steps[index + 1]
            const dropOffRate = nextStep ? 
              ((step.users - nextStep.users) / step.users * 100) : 0
            
            return (
              <div key={index} className="relative">
                <div className={`card p-6 ${isDropOff ? 'border-red-500/50 bg-red-500/5' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-full text-white text-sm font-semibold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold">{step.name}</h4>
                        <div className="flex items-center space-x-4 mt-1 text-sm text-dark-muted">
                          <span>{step.users.toLocaleString()} users</span>
                          <span>{step.conversionRate}% conversion</span>
                          {step.errors > 0 && (
                            <span className="text-red-400">{step.errors} errors</span>
                          )}
                          {step.frictionEvents > 0 && (
                            <span className="text-yellow-400">{step.frictionEvents} friction events</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-2xl font-semibold">{step.users.toLocaleString()}</div>
                      <div className="text-sm text-dark-muted">Users</div>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-dark-muted">Step completion</span>
                      <span className="font-medium">{step.conversionRate}%</span>
                    </div>
                    <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-500 ${
                          isDropOff ? 'bg-red-500' : 'bg-primary'
                        }`}
                        style={{ width: `${step.conversionRate}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Drop-off indicator */}
                {index < selectedFunnel.steps.length - 1 && (
                  <div className="flex items-center justify-center py-4">
                    <div className={`flex items-center space-x-2 text-sm ${
                      dropOffRate > 30 ? 'text-red-400' : 
                      dropOffRate > 15 ? 'text-yellow-400' : 'text-green-400'
                    }`}>
                      <ArrowRight size={16} />
                      <span>{dropOffRate.toFixed(1)}% drop-off</span>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Issues & Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Critical Issues</h3>
          <div className="space-y-4">
            {selectedFunnel.steps
              .filter(step => step.errors > 10 || step.frictionEvents > 20)
              .map((step, index) => (
                <div key={index} className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <h4 className="font-medium text-red-400 mb-2">{step.name}</h4>
                  <div className="space-y-1 text-sm text-dark-muted">
                    {step.errors > 10 && (
                      <div>• {step.errors} JavaScript errors detected</div>
                    )}
                    {step.frictionEvents > 20 && (
                      <div>• {step.frictionEvents} friction events (rage clicks, form issues)</div>
                    )}
                    <div>• Potential revenue impact: High</div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Recommendations</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <h4 className="font-medium text-blue-400 mb-2">Optimize Payment Step</h4>
              <p className="text-sm text-dark-muted">
                High error rate detected. Consider simplifying the payment form or adding better error messaging.
              </p>
            </div>
            <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
              <h4 className="font-medium text-green-400 mb-2">Implement Exit-Intent</h4>
              <p className="text-sm text-dark-muted">
                Add exit-intent popups on high drop-off steps to recover abandoning users.
              </p>
            </div>
            <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <h4 className="font-medium text-yellow-400 mb-2">A/B Test Form Fields</h4>
              <p className="text-sm text-dark-muted">
                Test reducing form fields in the checkout step to improve completion rates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}