import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { VisionCardItem } from '../types/vision'
import { THEME_LIST } from '../data/visionData'

interface LightboxModalProps {
  cards: VisionCardItem[]
  activeId: string | null
  onClose: () => void
  onSelect: (id: string) => void
}

export function LightboxModal({ cards, activeId, onClose, onSelect }: LightboxModalProps) {
  const index = activeId ? cards.findIndex((c) => c.id === activeId) : -1
  const card = index >= 0 ? cards[index] : null
  const theme = card ? THEME_LIST.find((t) => t.id === card.themeId) : null

  useEffect(() => {
    if (!activeId) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight' && index >= 0) {
        onSelect(cards[(index + 1) % cards.length].id)
      }
      if (e.key === 'ArrowLeft' && index >= 0) {
        onSelect(cards[(index - 1 + cards.length) % cards.length].id)
      }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [activeId, index, cards, onClose, onSelect])

  return (
    <AnimatePresence>
      {card && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1A15]/80 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={card.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-5 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#F5F0E8]/30 bg-[#F5F0E8]/12 text-[#F5F0E8] backdrop-blur-md transition-colors hover:bg-[#F5F0E8]/25"
            aria-label="Close fullscreen view"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev / Next arrows */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(cards[(index - 1 + cards.length) % cards.length].id)
            }}
            className="absolute top-1/2 left-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F5F0E8]/25 bg-[#F5F0E8]/12 text-[#F5F0E8] backdrop-blur-md transition-colors hover:bg-[#F5F0E8]/25 sm:left-6"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onSelect(cards[(index + 1) % cards.length].id)
            }}
            className="absolute top-1/2 right-3 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#F5F0E8]/25 bg-[#F5F0E8]/12 text-[#F5F0E8] backdrop-blur-md transition-colors hover:bg-[#F5F0E8]/25 sm:right-6"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Modal Content */}
          <motion.div
            key={card.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-[#D9C7AE]/40 bg-[#F5F0E8] shadow-2xl"
          >
            <div className="relative max-h-[66vh] min-h-[260px] w-full overflow-hidden bg-[#E7DAC6]">
              <img
                src={card.image}
                alt={card.title}
                className="h-full max-h-[66vh] w-full object-contain sm:object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-end sm:p-7">
              <div className="max-w-2xl">
                <div className="mb-1.5 flex items-center gap-2.5 text-[10px] font-medium tracking-[0.22em] text-[#B99A72] uppercase">
                  <span>{theme?.label}</span>
                  <span>·</span>
                  <span>{card.locationOrTag}</span>
                  <span>·</span>
                  <span>
                    {index + 1} / {cards.length}
                  </span>
                </div>
                <h3 className="font-editorial text-3xl font-light text-[#2C2620] sm:text-4xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5349]">{card.caption}</p>
              </div>

              {card.spec && (
                <div className="grid shrink-0 grid-cols-2 gap-x-6 gap-y-2 rounded-2xl border border-[#D9C7AE]/70 bg-[#FFFDF9]/85 px-5 py-3.5 text-left sm:text-right">
                  <div>
                    <span className="block text-[9px] tracking-[0.18em] text-[#84786B] uppercase">
                      Year
                    </span>
                    <span className="font-editorial text-base text-[#2C2620]">{card.spec.year}</span>
                  </div>
                  <div>
                    <span className="block text-[9px] tracking-[0.18em] text-[#84786B] uppercase">
                      Power
                    </span>
                    <span className="font-editorial text-base text-[#2C2620]">{card.spec.power}</span>
                  </div>
                  <div className="col-span-2 border-t border-[#D9C7AE]/40 pt-1.5">
                    <span className="block text-[9px] tracking-[0.18em] text-[#84786B] uppercase">
                      Powertrain
                    </span>
                    <span className="text-[11.5px] text-[#3C352E]">{card.spec.engine}</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
