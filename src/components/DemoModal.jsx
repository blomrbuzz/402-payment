import React, { useEffect } from 'react'
import RemittanceDemo from './demos/RemittanceDemo'
import MerchantDemo from './demos/MerchantDemo'
import PayrollDemo from './demos/PayrollDemo'
import CheckoutDemo from './demos/CheckoutDemo'

const tabs = [
  { key: 'remittance', label: 'Remittance', component: RemittanceDemo, color: '#2DFFB0' },
  { key: 'merchant', label: 'Merchant', component: MerchantDemo, color: '#A855F7' },
  { key: 'payroll', label: 'Payroll', component: PayrollDemo, color: '#FF3EA5' },
  { key: 'checkout', label: 'Checkout', component: CheckoutDemo, color: '#5A7FFF' },
]

export default function DemoModal({ open, onClose, initialTab = 'remittance' }) {
  const [active, setActive] = React.useState(initialTab)

  // Sync active with incoming tab whenever modal opens
  useEffect(() => {
    if (open) setActive(initialTab)
  }, [open, initialTab])

  // Lock body scroll while modal is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
  }, [open])

  // Close on escape
  useEffect(() => {
    if (!open) return
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const ActiveDemo = tabs.find(t => t.key === active).component

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
         style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(12px)', animation: 'fadeIn 0.2s ease-out' }}
         onClick={onClose}>
      <div className="relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[90vh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/10"
           style={{
             background: 'rgba(10,3,17,0.95)',
             backdropFilter: 'blur(40px)',
             animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
             boxShadow: '0 -20px 60px rgba(168,85,247,0.2), 0 20px 60px rgba(0,0,0,0.5)',
           }}
           onClick={e => e.stopPropagation()}>
        {/* Gradient top accent */}
        <div className="absolute top-0 left-0 right-0 h-px"
             style={{ background: 'linear-gradient(to right, transparent, #2DFFB0, #A855F7, #FF3EA5, transparent)' }}/>

        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-white/5 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs flex-shrink-0"
                 style={{ background: 'rgba(168,85,247,0.15)', color: '#A855F7', fontFamily: '"JetBrains Mono", monospace' }}>
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#A855F7', animation: 'pulse 1.5s infinite' }}/>
              DEMO MODE
            </div>
            <span className="text-sm text-white/50 truncate hidden sm:inline">Fully simulated · no real funds</span>
          </div>
          <button onClick={onClose}
                  className="w-9 h-9 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5 transition flex items-center justify-center flex-shrink-0"
                  aria-label="Close demo">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-2 border-b border-white/5 overflow-x-auto flex-shrink-0 scrollbar-thin">
          {tabs.map(t => {
            const isActive = active === t.key
            return (
              <button key={t.key} onClick={() => setActive(t.key)}
                      className="px-4 h-9 rounded-full text-sm font-medium transition-all whitespace-nowrap flex-shrink-0"
                      style={{
                        background: isActive ? `${t.color}20` : 'transparent',
                        color: isActive ? t.color : 'rgba(255,255,255,0.6)',
                        border: `1px solid ${isActive ? `${t.color}40` : 'transparent'}`,
                        fontFamily: '"Space Grotesk", sans-serif',
                      }}>
                {t.label}
              </button>
            )
          })}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <ActiveDemo />
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  )
}
