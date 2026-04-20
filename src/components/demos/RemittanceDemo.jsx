import React, { useState, useEffect } from 'react'

const corridors = [
  { code: 'INR', flag: '🇮🇳', country: 'India', rate: 83.68, wise: 82.14, xe: 82.04, remitly: 81.72 },
  { code: 'PHP', flag: '🇵🇭', country: 'Philippines', rate: 57.82, wise: 56.78, xe: 56.60, remitly: 56.38 },
  { code: 'MXN', flag: '🇲🇽', country: 'Mexico', rate: 17.34, wise: 17.02, xe: 16.96, remitly: 16.88 },
  { code: 'NGN', flag: '🇳🇬', country: 'Nigeria', rate: 1632.40, wise: 1601.00, xe: 1594.20, remitly: 1582.10 },
]

export default function RemittanceDemo() {
  const [amount, setAmount] = useState(500)
  const [corridor, setCorridor] = useState(corridors[0])
  const [status, setStatus] = useState('idle') // idle | sending | step1 | step2 | step3 | done
  const [txHash] = useState('5Kj8...xPq2r9Nm')

  const received = (amount * corridor.rate).toFixed(2)
  const wiseAmt = (amount * corridor.wise).toFixed(2)
  const saved = (received - wiseAmt).toFixed(2)

  useEffect(() => {
    if (status === 'idle' || status === 'done') return
    const steps = ['step1', 'step2', 'step3', 'done']
    const current = steps.indexOf(status)
    if (current < steps.length - 1) {
      const t = setTimeout(() => setStatus(steps[current + 1]), 900)
      return () => clearTimeout(t)
    }
  }, [status])

  const send = () => setStatus('step1')
  const reset = () => setStatus('idle')

  if (status !== 'idle') {
    const steps = [
      { key: 'step1', label: 'Locking FX rate', sub: 'Routing through on-chain oracles' },
      { key: 'step2', label: 'Swapping via liquidity pool', sub: 'Raydium · Orca · Jupiter aggregator' },
      { key: 'step3', label: 'Confirming on Solana', sub: `Tx ${txHash}` },
      { key: 'done', label: `Delivered to recipient`, sub: `₹${received} received in ${corridor.country}` },
    ]
    const order = ['step1', 'step2', 'step3', 'done']
    const currentIdx = order.indexOf(status)

    return (
      <div className="p-6 sm:p-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs mb-4"
               style={{ background: 'rgba(45,255,176,0.1)', borderColor: 'rgba(45,255,176,0.3)', fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#2DFFB0', animation: 'pulse 1s infinite' }}/>
            {status === 'done' ? 'Complete' : 'In progress'}
          </div>
          <div className="text-3xl sm:text-4xl font-bold mb-1" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            ${amount} <span className="text-white/30">→</span> {corridor.flag} ₹{received}
          </div>
          <div className="text-sm text-white/50">USD → {corridor.code}</div>
        </div>

        <div className="space-y-3 max-w-md mx-auto mb-6">
          {steps.map((s, i) => {
            const done = i < currentIdx
            const active = i === currentIdx
            return (
              <div key={s.key} className="flex items-start gap-3 p-3 rounded-xl border transition-all"
                   style={{
                     background: active ? 'rgba(168,85,247,0.08)' : 'rgba(255,255,255,0.02)',
                     borderColor: done ? 'rgba(45,255,176,0.3)' : active ? 'rgba(168,85,247,0.3)' : 'rgba(255,255,255,0.05)',
                   }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                     style={{ background: done ? '#2DFFB0' : active ? '#A855F7' : 'rgba(255,255,255,0.1)' }}>
                  {done ? (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  ) : active ? (
                    <div className="w-2 h-2 rounded-full bg-black" style={{ animation: 'pulse 1s infinite' }}/>
                  ) : (
                    <div className="w-1 h-1 rounded-full bg-white/30"/>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-medium ${done || active ? 'text-white' : 'text-white/40'}`}
                       style={{ fontFamily: '"Space Grotesk", sans-serif' }}>{s.label}</div>
                  <div className="text-xs text-white/40 truncate" style={{ fontFamily: '"JetBrains Mono", monospace' }}>{s.sub}</div>
                </div>
              </div>
            )
          })}
        </div>

        {status === 'done' && (
          <div className="max-w-md mx-auto space-y-3">
            <div className="p-4 rounded-xl border border-white/10 bg-white/[0.02]">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Settlement time</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>387ms</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">Network fee</span>
                <span style={{ fontFamily: '"JetBrains Mono", monospace' }}>$0.00021</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/60">You saved vs Wise</span>
                <span className="font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>
                  {corridor.code === 'NGN' ? '₦' : corridor.code === 'PHP' ? '₱' : corridor.code === 'MXN' ? '$' : '₹'}
                  {saved}
                </span>
              </div>
            </div>
            <button onClick={reset}
                    className="w-full h-11 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 transition text-sm font-semibold"
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              Send another
            </button>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="p-6 sm:p-8 max-w-lg mx-auto">
      <div className="mb-5">
        <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block" style={{ fontFamily: '"JetBrains Mono", monospace' }}>You send</label>
        <div className="flex items-center gap-2 p-4 rounded-2xl border border-white/10 bg-white/[0.02]">
          <span className="text-2xl sm:text-3xl font-bold text-white/40">$</span>
          <input type="number" value={amount} onChange={e => setAmount(Math.max(1, Number(e.target.value) || 0))}
                 className="flex-1 bg-transparent text-2xl sm:text-3xl font-bold outline-none w-full min-w-0"
                 style={{ fontFamily: '"Space Grotesk", sans-serif' }}/>
          <span className="text-sm text-white/50 flex-shrink-0">USD</span>
        </div>
      </div>

      <div className="flex justify-center mb-5">
        <div className="w-10 h-10 rounded-full border border-white/10 bg-white/5 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 5v14M19 12l-7 7-7-7"/></svg>
        </div>
      </div>

      <div className="mb-5">
        <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Recipient gets</label>
        <div className="p-4 rounded-2xl border bg-gradient-to-r"
             style={{ borderColor: 'rgba(45,255,176,0.3)', background: 'linear-gradient(to right, rgba(45,255,176,0.05), transparent)' }}>
          <div className="flex items-center justify-between gap-2">
            <div className="text-2xl sm:text-3xl font-bold truncate" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              {received.toLocaleString()}
            </div>
            <select value={corridor.code} onChange={e => setCorridor(corridors.find(c => c.code === e.target.value))}
                    className="bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-sm outline-none flex-shrink-0"
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              {corridors.map(c => <option key={c.code} value={c.code} className="bg-blomr-bg">{c.flag} {c.code}</option>)}
            </select>
          </div>
          <div className="text-xs text-white/50 mt-1" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
            Rate: 1 USD = {corridor.rate} {corridor.code}
          </div>
        </div>
      </div>

      <div className="mb-6 p-3 rounded-xl bg-white/[0.02] border border-white/5">
        <div className="text-xs text-white/40 mb-2 uppercase tracking-wider" style={{ fontFamily: '"JetBrains Mono", monospace' }}>vs competition</div>
        {[
          { name: 'Wise', amt: (amount * corridor.wise).toFixed(2) },
          { name: 'XE', amt: (amount * corridor.xe).toFixed(2) },
          { name: 'Remitly', amt: (amount * corridor.remitly).toFixed(2) },
        ].map(c => (
          <div key={c.name} className="flex justify-between text-xs py-1">
            <span className="text-white/50">{c.name}</span>
            <span className="text-white/60" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
              {corridor.code === 'NGN' ? '₦' : corridor.code === 'PHP' ? '₱' : corridor.code === 'MXN' ? '$' : '₹'}{Number(c.amt).toLocaleString()}
              <span style={{ color: '#FF3EA5' }}> · less</span>
            </span>
          </div>
        ))}
      </div>

      <button onClick={send}
              className="w-full h-12 rounded-full font-semibold text-black hover:scale-[1.02] transition-all"
              style={{
                background: 'linear-gradient(135deg, #2DFFB0 0%, #A855F7 50%, #FF3EA5 100%)',
                fontFamily: '"Space Grotesk", sans-serif',
                boxShadow: '0 0 30px rgba(168,85,247,0.4)',
              }}>
        Send ${amount} to {corridor.flag}
      </button>
      <p className="text-center text-xs text-white/40 mt-3" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
        Demo mode · no real funds moved
      </p>
    </div>
  )
}
