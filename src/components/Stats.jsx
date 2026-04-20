import React from 'react'

export default function Stats() {
  const comparisons = [
    { name: 'Wise', rate: '82.14', delta: '-1.8%' },
    { name: 'XE', rate: '82.04', delta: '-1.9%' },
    { name: 'Remitly', rate: '81.72', delta: '-2.3%' },
  ]

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left: copy */}
          <div>
            <div className="inline-block mb-4 text-xs font-mono text-blomr-green uppercase tracking-[0.2em]">
              ~ USD → INR corridor
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl leading-[1.05] tracking-tight mb-5">
              <span className="text-gradient">2% better FX</span>
              <br />
              than the competition.
            </h2>
            <p className="text-white/60 text-base sm:text-lg leading-relaxed mb-6">
              The first stablecoin-driven remittance corridor. We route through
              on-chain liquidity instead of correspondent banks — and pass the
              savings back to senders.
            </p>
            <div className="flex items-center gap-3 text-sm text-white/50 font-mono">
              <div className="w-8 h-px bg-gradient-to-r from-blomr-green to-transparent"/>
              Updated every 30 seconds
            </div>
          </div>

          {/* Right: comparison card */}
          <div className="relative">
            <div className="absolute -inset-1 bg-gradient-to-br from-blomr-green via-blomr-purple to-blomr-pink rounded-3xl blur-xl opacity-25" />
            <div className="relative rounded-3xl border border-white/10 bg-blomr-panel/80 backdrop-blur-xl p-6 sm:p-8">
              {/* blomr row */}
              <div className="flex items-center justify-between p-4 rounded-2xl border border-blomr-green/40 bg-gradient-to-r from-blomr-green/10 via-transparent to-transparent mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blomr-green via-blomr-purple to-blomr-pink flex items-center justify-center font-display font-bold text-black">
                    b
                  </div>
                  <div>
                    <div className="font-display font-semibold">blomr</div>
                    <div className="text-xs text-white/50 font-mono">Stablecoin-native</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono font-semibold text-lg">83.68</div>
                  <div className="text-xs text-blomr-green font-mono">Best</div>
                </div>
              </div>

              {/* competitors */}
              <div className="space-y-2">
                {comparisons.map((c) => (
                  <div key={c.name} className="flex items-center justify-between p-4 rounded-2xl border border-white/5 hover:border-white/10 transition">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl border border-white/10 flex items-center justify-center font-display text-white/60">
                        {c.name[0]}
                      </div>
                      <div>
                        <div className="font-display text-white/80">{c.name}</div>
                        <div className="text-xs text-white/40 font-mono">Traditional</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-white/80">{c.rate}</div>
                      <div className="text-xs text-blomr-pink font-mono">{c.delta}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-white/5 text-xs font-mono text-white/40 flex items-center justify-between">
                <span>1 USD equivalent</span>
                <span>Apr 20, 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
