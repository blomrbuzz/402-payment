import React, { useState, useEffect } from 'react'

export default function MerchantDemo() {
  const [amount, setAmount] = useState(42.50)
  const [phase, setPhase] = useState('setup') // setup | awaiting | paying | done

  useEffect(() => {
    if (phase === 'paying') {
      const t = setTimeout(() => setPhase('done'), 1400)
      return () => clearTimeout(t)
    }
  }, [phase])

  // Pseudo QR pattern — purely decorative
  const qrCells = []
  const size = 12
  const seed = Math.floor(amount * 100)
  for (let i = 0; i < size * size; i++) {
    const r = ((seed * (i + 1)) ^ (i * 17)) % 7
    qrCells.push(r < 3)
  }

  if (phase === 'setup') {
    return (
      <div className="p-6 sm:p-8 max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="text-xs text-white/50 uppercase tracking-wider mb-2" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Merchant terminal</div>
          <div className="text-sm text-white/70">Blue Bottle Coffee · SF</div>
        </div>

        <div className="mb-6">
          <label className="text-xs text-white/50 uppercase tracking-wider mb-2 block" style={{ fontFamily: '"JetBrains Mono", monospace' }}>Charge amount</label>
          <div className="flex items-center gap-2 p-5 rounded-2xl border border-white/10 bg-white/[0.02]">
            <span className="text-3xl font-bold text-white/40">$</span>
            <input type="number" step="0.01" value={amount}
                   onChange={e => setAmount(Math.max(0.01, Number(e.target.value) || 0))}
                   className="flex-1 bg-transparent text-3xl font-bold outline-none w-full"
                   style={{ fontFamily: '"Space Grotesk", sans-serif' }}/>
            <span className="text-sm text-white/50">USDC</span>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-2 mb-6">
          {[5, 10, 20, 50].map(n => (
            <button key={n} onClick={() => setAmount(n)}
                    className="h-10 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition text-sm"
                    style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
              ${n}
            </button>
          ))}
        </div>

        <button onClick={() => setPhase('awaiting')}
                className="w-full h-12 rounded-full font-semibold text-black hover:scale-[1.02] transition-all"
                style={{
                  background: 'linear-gradient(135deg, #2DFFB0 0%, #A855F7 50%, #FF3EA5 100%)',
                  fontFamily: '"Space Grotesk", sans-serif',
                  boxShadow: '0 0 30px rgba(168,85,247,0.4)',
                }}>
          Request ${amount.toFixed(2)}
        </button>
      </div>
    )
  }

  if (phase === 'awaiting') {
    return (
      <div className="p-6 sm:p-8 max-w-md mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs mb-4"
               style={{ background: 'rgba(168,85,247,0.1)', borderColor: 'rgba(168,85,247,0.3)', fontFamily: '"JetBrains Mono", monospace', color: '#A855F7' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A855F7', animation: 'pulse 1s infinite' }}/>
            Awaiting payment
          </div>
          <div className="text-3xl font-bold mb-1" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            ${amount.toFixed(2)}
          </div>
          <div className="text-sm text-white/50">Scan with any Solana wallet</div>
        </div>

        {/* QR code */}
        <div className="relative mx-auto mb-6 p-4 rounded-2xl bg-white" style={{ width: 'fit-content' }}>
          <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(${size}, 12px)` }}>
            {qrCells.map((on, i) => (
              <div key={i} className="w-3 h-3 rounded-sm" style={{ backgroundColor: on ? '#000' : 'transparent' }}/>
            ))}
          </div>
          {/* Logo in center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #2DFFB0, #A855F7, #FF3EA5)' }}>
            <span className="text-black font-bold text-lg" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>b</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button onClick={() => setPhase('paying')}
                  className="w-full h-11 rounded-full font-semibold text-sm hover:scale-[1.01] transition-all"
                  style={{
                    background: 'linear-gradient(135deg, #2DFFB0 0%, #A855F7 50%, #FF3EA5 100%)',
                    color: '#050008',
                    fontFamily: '"Space Grotesk", sans-serif',
                  }}>
            📱 Simulate customer tap
          </button>
          <button onClick={() => setPhase('setup')}
                  className="w-full h-11 rounded-full border border-white/15 hover:border-white/30 transition text-sm text-white/70"
                  style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  if (phase === 'paying') {
    return (
      <div className="p-6 sm:p-8 max-w-md mx-auto text-center">
        <div className="flex justify-center mb-6">
          <div className="relative w-24 h-24">
            <div className="absolute inset-0 rounded-full border-4 border-white/10"/>
            <div className="absolute inset-0 rounded-full border-4 border-transparent"
                 style={{
                   borderTopColor: '#2DFFB0',
                   borderRightColor: '#A855F7',
                   animation: 'spin 0.8s linear infinite',
                 }}/>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-2xl">💳</div>
            </div>
          </div>
        </div>
        <div className="text-xl font-bold mb-2" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
          Confirming on Solana
        </div>
        <div className="text-sm text-white/50" style={{ fontFamily: '"JetBrains Mono", monospace' }}>
          Block 287,491,203
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    )
  }

  // done
  return (
    <div className="p-6 sm:p-8 max-w-md mx-auto text-center">
      <div className="flex justify-center mb-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center"
             style={{ background: 'linear-gradient(135deg, #2DFFB0, #A855F7)' }}>
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
      </div>
      <div className="text-3xl font-bold mb-1" style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
        +${amount.toFixed(2)}
      </div>
      <div className="text-sm text-white/60 mb-6">Payment received</div>

      <div className="space-y-2 mb-6 text-left">
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Settlement time</span>
          <span className="text-sm font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>347ms</span>
        </div>
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Network fee</span>
          <span className="text-sm" style={{ fontFamily: '"JetBrains Mono", monospace' }}>$0.00018</span>
        </div>
        <div className="flex justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5">
          <span className="text-sm text-white/60">Savings vs Stripe (2.9%+30¢)</span>
          <span className="text-sm font-semibold" style={{ fontFamily: '"JetBrains Mono", monospace', color: '#2DFFB0' }}>
            ${(amount * 0.029 + 0.30 - 0.00018).toFixed(2)}
          </span>
        </div>
      </div>

      <button onClick={() => setPhase('setup')}
              className="w-full h-11 rounded-full border border-white/15 hover:border-white/30 hover:bg-white/5 transition text-sm font-semibold"
              style={{ fontFamily: '"Space Grotesk", sans-serif' }}>
        New charge
      </button>
    </div>
  )
}
