export interface Session {
  sessionId: string
  userId: string
  timestampStart: string
  timestampEnd: string
  userAgent: string
  browser: string
  os: string
  deviceType: string
  events: string
  duration: number
  pageViews: number
  errors: number
}

export interface Error {
  errorId: string
  sessionId: string
  timestamp: string
  errorMessage: string
  stackTrace: string
  type: 'javascript' | 'network' | 'ui' | 'performance'
  impactScore: number
  status: 'new' | 'investigating' | 'resolved'
  affectedUsers: number
}

export interface FrictionEvent {
  frictionEventId: string
  sessionId: string
  timestamp: string
  eventType: 'rageClick' | 'deadClick' | 'longWait' | 'formAbandonment'
  severity: 'low' | 'medium' | 'high'
  elementPath: string
}

export interface User {
  userId: string
  anonymousId: string
  createdAt: string
  totalSessions: number
  lastSeen: string
}

export interface ConversionFunnel {
  id: string
  name: string
  steps: FunnelStep[]
  conversionRate: number
  dropOffPoints: number[]
}

export interface FunnelStep {
  name: string
  users: number
  conversionRate: number
  errors: number
  frictionEvents: number
}

export interface RecoveryCampaign {
  id: string
  name: string
  type: 'email' | 'popup' | 'sms'
  triggerCondition: string
  targetUsers: number
  recoveredUsers: number
  conversionLift: number
  status: 'active' | 'paused' | 'completed'
}