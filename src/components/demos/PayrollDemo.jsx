import React, { useState, useEffect } from 'react'

const employees = [
  { name: 'Priya S.', role: 'Designer', country: '🇮🇳', currency: 'INR', amount: 4200, local: 351_456 },
  { name: 'Miguel T.', role: 'Engineer', country: '🇲🇽', currency: 'MXN', amount: 6800, local: 117_912 },
  { name: 'Amaka O.', role: 'PM', country: '🇳🇬', currency: 'NGN', amount: 5500, local: 8_978_200 },
  { name: 'Rina K.', role: 'Engineer', country: '🇵🇭', currency: 'PHP', amount: 3900, local: 225_498 },
  { name: 'Luca F.', role: 'Marketing', country: '🇮🇹', currency: 'EUR', amount: 4500, local: 4_125 },
  { name: 'Kenji W.', role: 'Engineer', country: '🇯🇵', currency: 'JPY', amount: 7200, local: 1_087_920 },
]

export default function PayrollDemo() {
  const [states, setStates] = useState(employees.map(() => 'queued'))
  const [running, setRunning] = useState(false)

  const total = employees.reduce((s, e) => s + e.amount, 0)
  const completed = states.filter(s => s === 'sent').length

  const run = () => {
    if (running) return
    setRunning(true)
    setStates(employees.map(() => 'queued'))

    // Stagger each employee: processing -> sent
    employees.forEach((_, i) => {
      setTimeout(() => {
        setStates(prev => prev.map((s, idx) => idx === i ? 'processing' : s))
      }, i * 250)

      setTimeout(() => {
        setStates(prev => prev.map((s, idx) => idx === i ? 'sent' : s))
        if (i === employees.length - 1) setRunning(false)
      }, i * 250 + 900)
    })
  }

  const reset = () => {
    setStates(employees.map(() => 'queued'))
    setRunning(false)
  }

  const allDone = completed === employees.length && !running

  return (
    <div className="p-6 sm:p-8 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-5 gap-3">
        <div>
          <div className="text-xs text-white/50 uppercase tracking-wider" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Payroll run</div>
          <div className="text-xl font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>April 2026 · 6 contractors</div>
        </div>
        <div className="text-right">
          <div className="text-xs text-white/50 uppercase tracking-wider" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Total</div>
          <div className="text-xl font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            ${total.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-white/50" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            {completed} / {employees.length} sent
          </span>
          <span className="text-white/50" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            {Math.round((completed / employees.length) * 100)}%
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div className="h-full transition-all duration-500"
               style={{
                 width: `${(completed / employees.length) * 100}%`,
                 background: 'linear-gradient(to right, #2DFFB0, #A855F7, #FF3EA5)',
               }}/>
        </div>
      </div>

      {/* Employee rows */}
      <div className="space-y-2 mb-5 max-h-72 overflow-y-auto pr-1">
        {employees.map((emp, i) => {
          const s = states[i]
          return (
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl border transition-all"
                 style={{
                   background: s === 'sent' ? 'rgba(45,255,176,0.05)' : s === 'processing' ? 'rgba(168,85,247,0.05)' : 'rgba(255,255,255,0.02)',
                   borderColor: s === 'sent' ? 'rgba(45,255,176,0.2)' : s === 'processing' ? 'rgba(168,85,247,0.2)' : 'rgba(255,255,255,0.05)',
                 }}>
              <div className="text-2xl flex-shrink-0">{emp.country}</div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{emp.name}</div>
                <div className="text-xs text-white/40 truncate" style={{ fontFamily: '"JetBrains Mono", monospace' }}>{emp.role} · {emp.currency}</div>
              </div>
              <div className="text-right flex-shrink-0 hidden sm:block">
                <div className="text-sm" style={{ fontFamily: '"JetBrains Mono", monospace' }}>${emp.amount.toLocaleString()}</div>
                <div className="text-xs text-white/40" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
                  {emp.local.toLocaleString()} {emp.currency}
                </div>
              </div>
              <div className="flex-shrink-0 w-20 text-right">
                {s === 'queued' && <span className="text-xs text-white/40" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Queued</span>}
                {s === 'processing' && (
                  <div className="inline-flex items-center gap-1.5 text-xs" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#A855F7' }}>
                    <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A855F7', animation: 'pulse 0.8s infinite' }}/>
                    Sending
                  </div>
                )}
                {s === 'sent' && (
                  <div className="inline-flex items-center gap-1 text-xs" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                    Sent
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Summary */}
      {allDone && (
        <div className="mb-5 p-4 rounded-2xl border"
             style={{ background: 'rgba(45,255,176,0.05)', borderColor: 'rgba(45,255,176,0.2)' }}>
          <div className="text-xs uppercase tracking-wider mb-2" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>
            Batch complete
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <div className="text-xs text-white/50">Total time</div>
              <div className="text-lg font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>2.4s</div>
            </div>
            <div>
              <div className="text-xs text-white/50">Total fees</div>
              <div className="text-lg font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>$0.001</div>
            </div>
            <div>
              <div className="text-xs text-white/50">Saved vs wire</div>
              <div className="text-lg font-bold" style={{ fontFamily: '"Space Grotesk", sans-serif', color: '#2DFFB0' }}>$174</div>
            </div>
          </div>
        </div>
      )}

      <button onClick={allDone ? reset : run} disabled={running}
              className="w-full h-12 rounded-full font-semibold text-black hover:scale-[1.02] transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              style={{
                background: 'linear-gradient(135deg, #2DFFB0 0%, #A855F7 50%, #FF3EA5 100%)',
                fontFamily: '"Space Grotesk", sans-serif',
                boxShadow: '0 0 30px rgba(168,85,247,0.4)',
              }}>
        {running ? 'Processing...' : allDone ? 'Run again' : `Run payroll · $${total.toLocaleString()}`}
      </button>
      <p className="text-center text-xs text-white/40 mt-3" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
        Demo mode · no real funds moved
      </p>
    </div>
  )
}
