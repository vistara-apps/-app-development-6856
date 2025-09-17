import { Session, Error, FrictionEvent, User, ConversionFunnel, RecoveryCampaign } from '../types'

const browsers = ['Chrome', 'Safari', 'Firefox', 'Edge']
const devices = ['Desktop', 'Mobile', 'Tablet']
const errorTypes = ['javascript', 'network', 'ui', 'performance'] as const
const frictionTypes = ['rageClick', 'deadClick', 'longWait', 'formAbandonment'] as const

function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function generateId(): string {
  return Math.random().toString(36).substr(2, 9)
}

export function generateMockData() {
  const sessions: Session[] = []
  const errors: Error[] = []
  const frictionEvents: FrictionEvent[] = []
  const users: User[] = []

  // Generate users
  for (let i = 0; i < 50; i++) {
    users.push({
      userId: generateId(),
      anonymousId: generateId(),
      createdAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
      totalSessions: randomBetween(1, 20),
      lastSeen: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString()
    })
  }

  // Generate sessions
  for (let i = 0; i < 200; i++) {
    const user = randomChoice(users)
    const startTime = new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000)
    const duration = randomBetween(30, 1800) // 30 seconds to 30 minutes
    const endTime = new Date(startTime.getTime() + duration * 1000)

    sessions.push({
      sessionId: generateId(),
      userId: user.userId,
      timestampStart: startTime.toISOString(),
      timestampEnd: endTime.toISOString(),
      userAgent: `Mozilla/5.0 (compatible; ${randomChoice(browsers)})`,
      browser: randomChoice(browsers),
      os: randomChoice(['Windows', 'macOS', 'iOS', 'Android']),
      deviceType: randomChoice(devices),
      events: JSON.stringify([]),
      duration,
      pageViews: randomBetween(1, 10),
      errors: randomBetween(0, 5)
    })
  }

  // Generate errors
  for (let i = 0; i < 100; i++) {
    const session = randomChoice(sessions)
    const errorMessages = [
      'Cannot read property of undefined',
      'Network request failed',
      'Element not found',
      'Script load timeout',
      'CORS policy blocked request'
    ]

    errors.push({
      errorId: generateId(),
      sessionId: session.sessionId,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      errorMessage: randomChoice(errorMessages),
      stackTrace: 'at Object.eval (bundle.js:1:1234)',
      type: randomChoice(errorTypes),
      impactScore: Math.random() * 100,
      status: randomChoice(['new', 'investigating', 'resolved']),
      affectedUsers: randomBetween(1, 50)
    })
  }

  // Generate friction events
  for (let i = 0; i < 150; i++) {
    const session = randomChoice(sessions)
    frictionEvents.push({
      frictionEventId: generateId(),
      sessionId: session.sessionId,
      timestamp: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString(),
      eventType: randomChoice(frictionTypes),
      severity: randomChoice(['low', 'medium', 'high']),
      elementPath: '/html/body/div[1]/main/button'
    })
  }

  // Generate conversion funnels
  const funnels: ConversionFunnel[] = [
    {
      id: 'checkout',
      name: 'Checkout Process',
      conversionRate: 67.5,
      dropOffPoints: [23, 45, 67],
      steps: [
        { name: 'Landing Page', users: 1000, conversionRate: 100, errors: 2, frictionEvents: 5 },
        { name: 'Product View', users: 850, conversionRate: 85, errors: 8, frictionEvents: 12 },
        { name: 'Add to Cart', users: 680, conversionRate: 80, errors: 15, frictionEvents: 25 },
        { name: 'Checkout', users: 475, conversionRate: 70, errors: 22, frictionEvents: 35 },
        { name: 'Payment', users: 338, conversionRate: 71, errors: 18, frictionEvents: 28 },
        { name: 'Confirmation', users: 270, conversionRate: 80, errors: 3, frictionEvents: 8 }
      ]
    },
    {
      id: 'signup',
      name: 'User Registration',
      conversionRate: 45.2,
      dropOffPoints: [15, 35],
      steps: [
        { name: 'Landing', users: 2000, conversionRate: 100, errors: 1, frictionEvents: 3 },
        { name: 'Form View', users: 1200, conversionRate: 60, errors: 5, frictionEvents: 15 },
        { name: 'Form Submit', users: 900, conversionRate: 75, errors: 12, frictionEvents: 30 },
        { name: 'Verification', users: 650, conversionRate: 72, errors: 8, frictionEvents: 18 },
        { name: 'Complete', users: 520, conversionRate: 80, errors: 2, frictionEvents: 5 }
      ]
    }
  ]

  // Generate recovery campaigns
  const campaigns: RecoveryCampaign[] = [
    {
      id: 'cart-abandonment',
      name: 'Cart Abandonment Recovery',
      type: 'email',
      triggerCondition: 'User abandoned cart after adding items',
      targetUsers: 150,
      recoveredUsers: 23,
      conversionLift: 15.3,
      status: 'active'
    },
    {
      id: 'error-recovery',
      name: 'Error Page Recovery',
      type: 'popup',
      triggerCondition: 'User encountered critical error',
      targetUsers: 87,
      recoveredUsers: 12,
      conversionLift: 13.8,
      status: 'active'
    },
    {
      id: 'form-help',
      name: 'Form Assistance Campaign',
      type: 'popup',
      triggerCondition: 'User struggles with form completion',
      targetUsers: 200,
      recoveredUsers: 45,
      conversionLift: 22.5,
      status: 'completed'
    }
  ]

  return { sessions, errors, frictionEvents, users, funnels, campaigns }
}