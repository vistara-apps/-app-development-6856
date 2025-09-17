import React, { createContext, useContext, useState, useEffect } from 'react'
import { Session, Error, FrictionEvent, User, ConversionFunnel, RecoveryCampaign } from '../types'
import { generateMockData } from '../utils/mockData'

interface DashboardContextType {
  sessions: Session[]
  errors: Error[]
  frictionEvents: FrictionEvent[]
  users: User[]
  funnels: ConversionFunnel[]
  campaigns: RecoveryCampaign[]
  selectedSession: Session | null
  setSelectedSession: (session: Session | null) => void
  selectedError: Error | null
  setSelectedError: (error: Error | null) => void
  isLoading: boolean
  refreshData: () => void
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined)

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<Session[]>([])
  const [errors, setErrors] = useState<Error[]>([])
  const [frictionEvents, setFrictionEvents] = useState<FrictionEvent[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [funnels, setFunnels] = useState<ConversionFunnel[]>([])
  const [campaigns, setCampaigns] = useState<RecoveryCampaign[]>([])
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [selectedError, setSelectedError] = useState<Error | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const refreshData = () => {
    setIsLoading(true)
    const mockData = generateMockData()
    setSessions(mockData.sessions)
    setErrors(mockData.errors)
    setFrictionEvents(mockData.frictionEvents)
    setUsers(mockData.users)
    setFunnels(mockData.funnels)
    setCampaigns(mockData.campaigns)
    setIsLoading(false)
  }

  useEffect(() => {
    refreshData()
  }, [])

  return (
    <DashboardContext.Provider value={{
      sessions,
      errors,
      frictionEvents,
      users,
      funnels,
      campaigns,
      selectedSession,
      setSelectedSession,
      selectedError,
      setSelectedError,
      isLoading,
      refreshData
    }}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (context === undefined) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}