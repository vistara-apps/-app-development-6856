import React, { useState, useRef, useEffect } from 'react'
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  FastForward, 
  Volume2, 
  Maximize2,
  User,
  Globe,
  Smartphone,
  Clock
} from 'lucide-react'
import { useDashboard } from '../../contexts/DashboardContext'

export default function SessionReplay() {
  const { selectedSession, setSelectedSession } = useDashboard()
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [playbackSpeed, setPlaybackSpeed] = useState(1)
  const videoRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying && selectedSession) {
      interval = setInterval(() => {
        setCurrentTime(prev => {
          const maxTime = selectedSession.duration
          const newTime = prev + (1 * playbackSpeed)
          if (newTime >= maxTime) {
            setIsPlaying(false)
            return maxTime
          }
          return newTime
        })
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [isPlaying, playbackSpeed, selectedSession])

  if (!selectedSession) {
    return (
      <div className="card p-8 text-center">
        <Play className="mx-auto mb-4 text-dark-muted" size={48} />
        <h3 className="text-lg font-semibold mb-2">No Session Selected</h3>
        <p className="text-dark-muted">Select a session from the dashboard to view the replay.</p>
      </div>
    )
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleRestart = () => {
    setCurrentTime(0)
    setIsPlaying(false)
  }

  const handleSpeedChange = (speed: number) => {
    setPlaybackSpeed(speed)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSelectedSession(null)}
          className="p-2 hover:bg-white/5 rounded-lg transition-colors"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-semibold">Session Replay</h1>
          <p className="text-dark-muted">Understand user behavior and issues</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-3">
          <div className="card p-0 overflow-hidden">
            {/* Mock Video Area */}
            <div 
              ref={videoRef}
              className="relative bg-gray-900 aspect-video flex items-center justify-center"
            >
              <div className="text-center">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-4 mx-auto">
                  <Globe size={40} className="text-white/60" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Session Recording</h3>
                <p className="text-white/60">
                  {isPlaying ? 'Playing user interaction...' : 'User session ready to play'}
                </p>
                <div className="mt-4 text-white/40 text-sm">
                  {formatTime(currentTime)} / {formatTime(selectedSession.duration)}
                </div>
              </div>

              {/* Play overlay */}
              {!isPlaying && (
                <button
                  onClick={handlePlayPause}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/40 transition-colors"
                >
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                    <Play size={24} className="text-white ml-1" />
                  </div>
                </button>
              )}
            </div>

            {/* Controls */}
            <div className="p-4 bg-dark-surface">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handlePlayPause}
                  className="w-10 h-10 bg-primary rounded-full flex items-center justify-center hover:bg-primary/80 transition-colors"
                >
                  {isPlaying ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white ml-0.5" />}
                </button>

                <button
                  onClick={handleRestart}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <RotateCcw size={16} />
                </button>

                <div className="flex-1">
                  <div className="relative">
                    <div className="h-1 bg-white/20 rounded-full">
                      <div 
                        className="h-1 bg-primary rounded-full transition-all duration-300"
                        style={{ width: `${(currentTime / selectedSession.duration) * 100}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={selectedSession.duration}
                      value={currentTime}
                      onChange={(e) => setCurrentTime(Number(e.target.value))}
                      className="absolute inset-0 w-full h-1 opacity-0 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-dark-muted">Speed:</span>
                  {[0.5, 1, 1.5, 2].map(speed => (
                    <button
                      key={speed}
                      onClick={() => handleSpeedChange(speed)}
                      className={`px-2 py-1 rounded text-sm ${
                        playbackSpeed === speed ? 'bg-primary text-white' : 'bg-white/5 hover:bg-white/10'
                      }`}
                    >
                      {speed}x
                    </button>
                  ))}
                </div>

                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <Volume2 size={16} />
                </button>

                <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                  <Maximize2 size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Session Info */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Session Info</h3>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <User size={16} className="text-dark-muted" />
                <div>
                  <div className="text-sm font-medium">User ID</div>
                  <div className="text-xs text-dark-muted">{selectedSession.userId}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Smartphone size={16} className="text-dark-muted" />
                <div>
                  <div className="text-sm font-medium">{selectedSession.deviceType}</div>
                  <div className="text-xs text-dark-muted">{selectedSession.browser} on {selectedSession.os}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Clock size={16} className="text-dark-muted" />
                <div>
                  <div className="text-sm font-medium">Duration</div>
                  <div className="text-xs text-dark-muted">{formatTime(selectedSession.duration)}</div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Globe size={16} className="text-dark-muted" />
                <div>
                  <div className="text-sm font-medium">Page Views</div>
                  <div className="text-xs text-dark-muted">{selectedSession.pageViews} pages</div>
                </div>
              </div>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-lg font-semibold mb-4">Events Timeline</h3>
            
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {/* Mock events */}
              {[
                { time: 5, event: 'Page Load', type: 'navigation' },
                { time: 12, event: 'Button Click', type: 'interaction' },
                { time: 18, event: 'Form Focus', type: 'interaction' },
                { time: 25, event: 'Scroll Down', type: 'interaction' },
                { time: 32, event: 'Error Occurred', type: 'error' },
                { time: 38, event: 'Rage Click', type: 'friction' },
                { time: 45, event: 'Page Exit', type: 'navigation' }
              ].map((event, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-2 rounded cursor-pointer ${
                    currentTime >= event.time ? 'bg-primary/20' : 'bg-white/5 hover:bg-white/10'
                  }`}
                  onClick={() => setCurrentTime(event.time)}
                >
                  <div className={`w-2 h-2 rounded-full ${
                    event.type === 'error' ? 'bg-red-500' :
                    event.type === 'friction' ? 'bg-yellow-500' :
                    event.type === 'interaction' ? 'bg-blue-500' : 'bg-green-500'
                  }`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium">{event.event}</div>
                    <div className="text-xs text-dark-muted">{formatTime(event.time)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}