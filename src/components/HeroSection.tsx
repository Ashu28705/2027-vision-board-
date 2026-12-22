import { motion } from 'framer-motion'
import { ArrowDown, Smartphone } from 'lucide-react'
import { HERO_COLLAGE_IDS } from '../data/visionData'
import type { VisionCardItem } from '../types/vision'

interface HeroSectionProps {
  cards: VisionCardItem[]
  onOpenWallpaper: () => void
}

const COLLAGE_POSITIONS = [
  {
    wrapper: 'col-span-2 row-span-1 sm:col-span-4 lg:col-span-4 lg:translate-y-4 -rotate-[1.4deg]',
    aspect: 'aspect-[4/3]',
    targetId: 'money',
  },
  {
    wrapper: 'col-span-2 row-span-1 sm:col-span-4 lg:col-span-4 lg:-translate-y-3 rotate-[1.1deg]',
    aspect: 'aspect-[16/10]',
    targetId: 'garage',
  },
  {
    wrapper: 'col-span-1 row-span-1 sm:col-span-4 lg:col-span-4 lg:translate-y-6 -rotate-[0.9deg]',
    aspect: 'aspect-[4/3]',
    targetId: 'study',
  },
  {
    wrapper: 'col-span-1 row-span-1 sm:col-span-4 lg:col-span-4 lg:-translate-y-1 rotate-[1.4deg]',
    aspect: 'aspect-[4/3]',
    targetId: 'adventure',
  },
  {
    wrapper: 'col-span-1 row-span-1 sm:col-span-4 lg:col-span-4 lg:translate-y-5 -rotate-[1.2deg]',
    aspect: 'aspect-[4/3]',
    targetId: 'health',
  },
  {
    wrapper: 'col-span-1 row-span-1 sm:col-span-4 lg:col-span-4 lg:-translate-y-2 rotate-[0.8deg]',
    aspect: 'aspect-[16/10]',
    targetId: 'success',
  },
]

export function HeroSection({ cards, onOpenWallpaper }: HeroSectionProps) {
  const collageItems = HERO_COLLAGE_IDS.map((entry, idx) => ({
    ...entry,
    card: cards.find((c) => c.id === entry.id),
    pos: COLLAGE_POSITIONS[idx],
  }))

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-4 pt-24 pb-16 sm:px-8 lg:px-12 lg:pt-28"
    >
      {/* Ambient soft luxury gradient washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full bg-[#B9C5B5]/28 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-0 h-[440px] w-[440px] rounded-full bg-[#C6B8D8]/24 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/3 h-[360px] w-[520px] rounded-full bg-[#D9C7AE]/28 blur-[100px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        {/* Editorial Title Header */}
        <div className="mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-3"
          >
            <span className="h-[1px] w-8 bg-[#B99A72]/70" />
            <span className="text-[10px] font-medium tracking-[0.34em] text-[#84786B] uppercase">
              Personal Vision Journal
            </span>
            <span className="h-[1px] w-8 bg-[#B99A72]/70" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial text-[clamp(5.2rem,14vw,11rem)] leading-[0.88] font-light tracking-[0.12em] text-[#2C2620]"
          >
            2027
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="font-editorial mt-5 text-[clamp(1.25rem,2.4vw,1.85rem)] font-light italic tracking-[0.02em] text-[#5C5349]"
          >
            A year of growth, freedom and becoming.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#money"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#2C2620] px-7 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#F5F0E8] uppercase shadow-[0_14px_34px_-14px_rgba(44,38,32,0.5)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#3F362E]"
            >
              <span>Explore Vision Board</span>
              <ArrowDown className="h-3.5 w-3.5 text-[#D9C7AE] transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onOpenWallpaper}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B99A72]/45 bg-[#FFFDF9]/75 px-5 py-3.5 text-[11px] font-medium tracking-[0.16em] text-[#3C352E] uppercase backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B99A72] hover:bg-white"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#B99A72]" />
              <span>9:16 Wallpaper</span>
            </button>
          </motion.div>
        </div>

        {/* Interactive Six-Dream Editorial Collage */}
        <motion.div
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-2 gap-3.5 sm:grid-cols-8 sm:gap-5 lg:mt-16 lg:grid-cols-12 lg:gap-6"
        >
          {collageItems.map((item, idx) => (
            <motion.a
              key={item.id}
              href={`#${item.pos.targetId}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.48 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, rotate: 0, scale: 1.02 }}
              className={`group glass-card relative block overflow-hidden rounded-[22px] p-2 transition-shadow duration-500 hover:z-20 hover:shadow-[0_28px_56px_-22px_rgba(44,38,32,0.28)] sm:p-2.5 ${item.pos.wrapper}`}
            >
              <div className={`relative w-full overflow-hidden rounded-[16px] bg-[#EDE5D8] ${item.pos.aspect}`}>
                {item.card && (
                  <img
                    src={item.card.image}
                    alt={item.card.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2620]/60 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                <div className="absolute right-3 bottom-2.5 left-3 translate-y-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="font-editorial text-sm text-[#F5F0E8]">
                    {item.card?.title}
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between px-1.5 pt-2.5 pb-1">
                <span className="text-[9.5px] font-medium tracking-[0.2em] text-[#3C352E] sm:text-[10px]">
                  {item.themeLabel}
                </span>
                <span className="font-editorial text-xs text-[#B99A72]">0{idx + 1}</span>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Quiet interaction hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-10 text-center text-[10px] tracking-[0.22em] text-[#84786B] uppercase"
        >
          Drag, resize & rearrange every card · Auto-saved locally
        </motion.p>
      </div>
    </section>
  )
}
