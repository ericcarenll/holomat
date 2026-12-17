import { useEffect, useState } from 'react'
import './App.css'

const sectors = [
  { id: '01', name: 'ORION', angle: -42, x: 26, y: 28 },
  { id: '02', name: 'LYRA', angle: 18, x: 69, y: 25 },
  { id: '03', name: 'CYGNUS', angle: 58, x: 78, y: 58 },
  { id: '04', name: 'VEGA', angle: 118, x: 50, y: 78 },
  { id: '05', name: 'DRACO', angle: 196, x: 21, y: 61 },
]

function Icon({ name, size = 20 }) {
  const paths = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
    pulse: <><path d="M3 12h4l2-6 4 12 2-6h6"/></>,
    scan: <><circle cx="12" cy="12" r="3"/><path d="M4.9 4.9a10 10 0 0 1 14.2 0M4.9 19.1a10 10 0 0 0 14.2 0"/><path d="M8 8a6 6 0 0 0 0 8M16 8a6 6 0 0 1 0 8"/></>,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></>,
    target: <><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></>,
    cog: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-2.6V20a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 6.4 14H6.2v-2.6h.2a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L7.6 8l1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.6v-.2H15V5a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2V14H21a1.7 1.7 0 0 0-1.6 1Z"/></>,
  }
  return <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
}

function App() {
  const [activeNav, setActiveNav] = useState('TACTICAL')
  const [selected, setSelected] = useState(sectors[2])
  const [zoom, setZoom] = useState(68)
  const [locked, setLocked] = useState(false)
  const [time, setTime] = useState(() => new Date())

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const navItems = [
    ['OVERVIEW', 'grid'],
    ['TACTICAL', 'target'],
    ['SIGNALS', 'pulse'],
    ['SCAN', 'scan'],
    ['LAYERS', 'layers'],
  ]

  return (
    <main className="holomat">
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark"><span /></div>
          <div>
            <strong>HOLOMAT</strong>
            <small>TACTICAL DISPLAY SYSTEM</small>
          </div>
        </div>
        <div className="mission">
          <span>MISSION</span>
          <strong>KEPLER // EXPLORATION</strong>
        </div>
        <div className="system-status">
          <div className="status-dot" />
          <div><span>SYSTEM</span><strong>ONLINE</strong></div>
          <div className="time"><span>UTC</span><strong>{time.toISOString().slice(11, 19)}</strong></div>
        </div>
      </header>

      <aside className="sidebar">
        <nav>
          {navItems.map(([label, icon]) => (
            <button key={label} className={activeNav === label ? 'active' : ''} onClick={() => setActiveNav(label)}>
              <Icon name={icon} size={20} />
              <span>{label}</span>
            </button>
          ))}
        </nav>
        <button className="settings" aria-label="Settings"><Icon name="cog" size={21} /></button>
      </aside>

      <section className="workspace">
        <div className="map-toolbar">
          <div>
            <span className="eyebrow">ACTIVE MAP</span>
            <strong>CELESTIAL SECTOR 7</strong>
          </div>
          <div className="zoom-control">
            <button onClick={() => setZoom(v => Math.max(20, v - 10))}>−</button>
            <div><span style={{ width: `${zoom}%` }} /></div>
            <button onClick={() => setZoom(v => Math.min(100, v + 10))}>+</button>
          </div>
        </div>

        <div className="map-stage">
          <div className="grid-plane" style={{ transform: `scale(${0.82 + zoom / 550})` }} />
          <svg className="constellation" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points="26,28 49,38 69,25 78,58 50,78 21,61 26,28" />
            <polyline points="49,38 54,55 78,58" />
            <polyline points="21,61 54,55 69,25" />
            {sectors.map(s => <circle key={s.id} cx={s.x} cy={s.y} r="0.7" />)}
          </svg>
          <div className="orbital ring-a" />
          <div className="orbital ring-b" />
          <div className="orbital ring-c" />
          {sectors.map((sector) => (
            <button
              key={sector.id}
              className={`sector ${selected.id === sector.id ? 'selected' : ''}`}
              style={{ left: `${sector.x}%`, top: `${sector.y}%` }}
              onClick={() => setSelected(sector)}
              aria-label={`Select ${sector.name}`}
            >
              <span className="sector-core" />
              <span className="sector-label"><b>{sector.id}</b>{sector.name}</span>
            </button>
          ))}
          <div className="scan-sweep" />
        </div>
      </section>

      <aside className="telemetry">
        <section className="target-card">
          <div className="card-heading"><span>TARGET LOCK</span><small>{locked ? 'ENGAGED' : 'STANDBY'}</small></div>
          <div className="target-graphic">
            <div className="target-ring"><span /></div>
            <div className="target-data">
              <span>{selected.id}</span>
              <strong>{selected.name}</strong>
              <small>HEX 7-{selected.id}9A</small>
            </div>
          </div>
          <button className={locked ? 'lock-button active' : 'lock-button'} onClick={() => setLocked(v => !v)}>
            <Icon name="target" size={18} />
            {locked ? 'DISENGAGE' : 'ACQUIRE LOCK'}
          </button>
        </section>

        <section className="readout">
          <div className="card-heading"><span>TELEMETRY</span><small>LIVE</small></div>
          <div className="metric"><span>DISTANCE</span><strong>{locked ? '18.42' : '21.76'} <small>LY</small></strong></div>
          <div className="metric"><span>VECTOR</span><strong>{selected.angle > 0 ? '+' : '−'}{Math.abs(selected.angle)}.0°</strong></div>
          <div className="signal-bars">
            {[42, 70, 55, 82, 64, 92, 48, 76, 58, 88].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}
          </div>
        </section>

        <section className="coordinates">
          <div className="card-heading"><span>COORDINATES</span></div>
          <div className="coord-grid">
            <span>X</span><strong>{selected.x.toFixed(3)}</strong>
            <span>Y</span><strong>{selected.y.toFixed(3)}</strong>
            <span>Z</span><strong>004.882</strong>
          </div>
        </section>
      </aside>
    </main>
  )
}

export default App
