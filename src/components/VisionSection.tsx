import { motion } from 'framer-motion'
import { DraggableCard } from './DraggableCard'
import type { BoardState, CardLayout, ThemeMeta, VisionCardItem } from '../types/vision'

interface VisionSectionProps {
  theme: ThemeMeta
  cards: VisionCardItem[]
  layouts: Record<string, CardLayout>
  viewMode: BoardState['viewMode']
  showCaptionsGlobal: boolean
  onLayoutChange: (id: string, patch: Partial<CardLayout>) => void
  onBringToFront: (id: string) => void
  onResetSingle: (id: string) => void
  onOpenLightbox: (id: string) => void
  onReorderSwap: (sourceId: string, targetId: string) => void
}

const THEME_BG: Record<ThemeMeta['id'], string> = {
  money: 'from-[#F5F0E8]/60 via-[#EFE7DA]/55 to-[#F5F0E8]/30',
  garage: 'from-[#F5F0E8]/50 via-[#EAE0D0]/50 to-[#F5F0E8]/40',
  study: 'from-[#F2EFF5]/55 via-[#EBE5F0]/50 to-[#F5F0E8]/35',
  adventure: 'from-[#EFF2EC]/55 via-[#E5EBE2]/50 to-[#F5F0E8]/35',
  health: 'from-[#F0F3ED]/60 via-[#E7ECE3]/45 to-[#F5F0E8]/35',
  success: 'from-[#F6F1E9]/60 via-[#EDE3D4]/50 to-[#F5F0E8]/35',
}

export function VisionSection({
  theme,
  cards,
  layouts,
  viewMode,
  showCaptionsGlobal,
  onLayoutChange,
  onBringToFront,
  onResetSingle,
  onOpenLightbox,
  onReorderSwap,
}: VisionSectionProps) {
  const orderedCards = [...cards].sort((a, b) => {
    const la = layouts[a.id] ?? a.defaultLayout
    const lb = layouts[b.id] ?? b.defaultLayout
    return la.order - lb.order
  })

  return (
    <section
      id={theme.id}
      className={`relative scroll-mt-20 border-t border-[#D9C7AE]/40 bg-gradient-to-b py-20 sm:py-28 ${THEME_BG[theme.id]}`}
    >
      {/* Subtle section accent aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-[300px] w-[620px] -translate-x-1/2 rounded-full opacity-25 blur-[110px]"
        style={{ backgroundColor: theme.accent }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col items-start justify-between gap-6 border-b border-[#D9C7AE]/50 pb-8 md:mb-16 md:flex-row md:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span
                className="font-editorial text-lg font-medium tracking-[0.12em]"
                style={{ color: theme.accent }}
              >
                {theme.number}
              </span>
              <span className="h-[1px] w-10" style={{ backgroundColor: theme.accent }} />
              <span className="font-editorial text-base italic text-[#6E6357]">
                {theme.subtitle}
              </span>
            </div>
            <h2 className="font-editorial text-[clamp(2.3rem,5vw,4rem)] leading-[0.98] font-light tracking-[0.06em] text-[#2C2620]">
              {theme.label}
            </h2>
          </div>

          <p className="max-w-md text-[13.5px] leading-relaxed font-light text-[#5C5349] sm:text-[14.5px]">
            {theme.description}
          </p>
        </motion.div>

        {/* Interactive Board Surface */}
        {viewMode === 'scrapbook' ? (
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-6 py-4 sm:gap-8 lg:gap-10"
          >
            {orderedCards.map((card) => (
              <DraggableCard
                key={card.id}
                card={card}
                layout={layouts[card.id] ?? card.defaultLayout}
                viewMode={viewMode}
                showCaptionsGlobal={showCaptionsGlobal}
                onLayoutChange={onLayoutChange}
                onBringToFront={onBringToFront}
                onResetSingle={onResetSingle}
                onOpenLightbox={onOpenLightbox}
              />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {orderedCards.map((card) => (
              <DraggableCard
                key={card.id}
                card={card}
                layout={layouts[card.id] ?? card.defaultLayout}
                viewMode={viewMode}
                showCaptionsGlobal={showCaptionsGlobal}
                onLayoutChange={onLayoutChange}
                onBringToFront={onBringToFront}
                onResetSingle={onResetSingle}
                onOpenLightbox={onOpenLightbox}
                onReorderSwap={onReorderSwap}
              />
            ))}
          </motion.div>
        )}
      </div>
    </section>
  )
}
