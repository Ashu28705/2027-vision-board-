import { useState } from 'react'
import { motion } from 'framer-motion'
import { DraggableCard } from './DraggableCard'
import type { BoardState, CardLayout, ThemeMeta, VisionCardItem } from '../types/vision'

interface DreamGarageSectionProps {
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

const ORIGIN_FILTERS = ['All', 'Japan', 'Italy', 'France'] as const

export function DreamGarageSection({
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
}: DreamGarageSectionProps) {
  const [originFilter, setOriginFilter] = useState<(typeof ORIGIN_FILTERS)[number]>('All')

  const orderedCards = [...cards]
    .sort((a, b) => (layouts[a.id]?.order ?? a.defaultLayout.order) - (layouts[b.id]?.order ?? b.defaultLayout.order))
    .filter((c) => originFilter === 'All' || c.spec?.origin === originFilter)

  return (
    <section
      id={theme.id}
      className="relative scroll-mt-20 border-t border-[#D9C7AE]/45 bg-gradient-to-b from-[#F5F0E8]/60 via-[#EBE1D2]/55 to-[#F5F0E8]/55 py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 h-[340px] w-[520px] rounded-full bg-[#B99A72]/18 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
        {/* Garage Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#D9C7AE]/60 pb-8 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="font-editorial text-lg font-medium tracking-[0.12em] text-[#9E825E]">
                {theme.number}
              </span>
              <span className="h-[1px] w-10 bg-[#B99A72]" />
              <span className="font-editorial text-base italic text-[#6E6357]">
                {theme.subtitle}
              </span>
            </div>
            <h2 className="font-editorial text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] font-light tracking-[0.06em] text-[#2C2620]">
              {theme.label}
            </h2>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-[13.5px] leading-relaxed font-light text-[#5C5349] lg:text-right sm:text-[14.5px]">
              {theme.description}
            </p>

            {/* Subtle origin filter strip */}
            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#D9C7AE]/70 bg-[#FFFDF9]/75 p-1 backdrop-blur-sm">
              {ORIGIN_FILTERS.map((origin) => {
                const count =
                  origin === 'All'
                    ? cards.length
                    : cards.filter((c) => c.spec?.origin === origin).length
                const active = originFilter === origin
                return (
                  <button
                    key={origin}
                    type="button"
                    onClick={() => setOriginFilter(origin)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase transition-all ${
                      active
                        ? 'bg-[#2C2620] text-[#F5F0E8] shadow-sm'
                        : 'text-[#5C5349] hover:text-[#2C2620]'
                    }`}
                  >
                    {origin} <span className="opacity-60">{count}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </motion.div>

        {/* Vehicle Roster Bar (quick-jump to inspect any of the 7 cars) */}
        <div className="mb-10 flex flex-wrap gap-2">
          {cards.map((car, idx) => (
            <button
              key={car.id}
              type="button"
              onClick={() => onOpenLightbox(car.id)}
              className="group flex cursor-pointer items-center gap-2 rounded-full border border-[#D9C7AE]/60 bg-[#FFFDF9]/65 px-3.5 py-1.5 text-left transition-all hover:border-[#B99A72] hover:bg-white"
            >
              <span className="font-editorial text-xs text-[#B99A72]">0{idx + 1}</span>
              <span className="text-[11px] font-medium text-[#3C352E] group-hover:text-[#2C2620]">
                {car.title}
              </span>
            </button>
          ))}
        </div>

        {/* Dedicated 7-Car Interactive Gallery */}
        {viewMode === 'scrapbook' ? (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-center gap-6 py-4 sm:gap-8"
          >
            {orderedCards.map((card) => (
              <DraggableCard
                key={card.id}
                card={card}
                layout={layouts[card.id] ?? card.defaultLayout}
                viewMode={viewMode}
                showCaptionsGlobal={showCaptionsGlobal}
                isGarage
                onLayoutChange={onLayoutChange}
                onBringToFront={onBringToFront}
                onResetSingle={onResetSingle}
                onOpenLightbox={onOpenLightbox}
              />
            ))}
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {orderedCards.map((card, i) => (
              <div
                key={card.id}
                className={
                  originFilter === 'All' && i === orderedCards.length - 1
                    ? 'sm:col-span-2 lg:col-span-3 lg:mx-auto lg:w-[66%]'
                    : ''
                }
              >
                <DraggableCard
                  card={card}
                  layout={layouts[card.id] ?? card.defaultLayout}
                  viewMode={viewMode}
                  showCaptionsGlobal={showCaptionsGlobal}
                  isGarage
                  onLayoutChange={onLayoutChange}
                  onBringToFront={onBringToFront}
                  onResetSingle={onResetSingle}
                  onOpenLightbox={onOpenLightbox}
                  onReorderSwap={onReorderSwap}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
