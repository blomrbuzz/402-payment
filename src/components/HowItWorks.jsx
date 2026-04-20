import React from 'react'

const steps = [
  {
    n: '01',
    title: 'Connect',
    desc: 'Link your Solana wallet or fund with a card via MoonPay. Takes 30 seconds.',
    accent: '#2DFFB0',
  },
  {
    n: '02',
    title: 'Route',
    desc: 'blomr finds the best on-chain liquidity route for your payment or transfer.',
    accent: '#A855F7',
  },
  {
    n: '03',
    title: 'Settle',
    desc: 'Receiver gets local currency or stablecoin. Settled in under 400ms, globally.',
    accent: '#FF3EA5',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-28 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-block mb-4 text-xs font-mono text-blomr-pink uppercase tracking-[0.2em]">
            ~ How it works
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl leading-tight tracking-tight">
            Three steps.
            <br/>
            <span className="text-gradient">Zero friction.</span>
          </h2>
        </div>

        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-blomr-green via-blomr-purple to-blomr-pink opacity-40" />

          <div className="grid md:grid-cols-3 gap-5 md:gap-8 relative">
            {steps.map((s, i) => (
              <div key={s.n} className="relative">
                {/* Number circle */}
                <div className="flex md:justify-center mb-5">
                  <div className="relative">
                    <div
                      className="absolute inset-0 rounded-full blur-xl opacity-50"
                      style={{ backgroundColor: s.accent }}
                    />
                    <div
                      className="relative w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center font-display font-bold text-black text-lg"
                      style={{ backgroundColor: s.accent }}
                    >
                      {s.n}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="md:text-center">
                  <h3 className="font-display font-bold text-2xl mb-2">{s.title}</h3>
                  <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-xs md:mx-auto">
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
