import { motion } from 'framer-motion'
import { ArrowUp, Smartphone, Download } from 'lucide-react'

interface FooterSectionProps {
  onOpenExport: (tab: 'board' | 'wallpaper') => void
}

export function FooterSection({ onOpenExport }: FooterSectionProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#D9C7AE]/50 bg-gradient-to-b from-[#F5F0E8] via-[#EFE7DA] to-[#E5D7C3] py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B99A72]/20 blur-[120px]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-3xl px-6 text-center"
      >
        <div className="mx-auto mb-8 h-[1px] w-20 bg-[#B99A72]/70" />

        <h2 className="font-editorial text-[clamp(4.8rem,13vw,9.5rem)] leading-[0.88] font-light tracking-[0.14em] text-[#2C2620]">
          2027
        </h2>

        <p className="mt-7 text-[clamp(0.85rem,1.8vw,1.1rem)] font-medium tracking-[0.3em] text-[#3C352E] uppercase">
          THE YEAR I TURN MY DREAMS INTO REALITY.
        </p>

        <div className="mx-auto mt-10 h-[1px] w-12 bg-[#B99A72]/60" />

        <div className="no-print mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onOpenExport('board')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2C2620] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#F5F0E8] uppercase transition-all hover:bg-[#3F362E]"
          >
            <Download className="h-3.5 w-3.5 text-[#D9C7AE]" />
            <span>Save Board</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenExport('wallpaper')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#B99A72]/60 bg-[#FFFDF9]/80 px-5 py-3 text-[11px] font-medium tracking-[0.16em] text-[#2C2620] uppercase transition-all hover:border-[#B99A72] hover:bg-white"
          >
            <Smartphone className="h-3.5 w-3.5 text-[#B99A72]" />
            <span>9:16 Wallpaper</span>
          </button>

          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#D9C7AE]/80 bg-[#FFFDF9]/60 px-4 py-3 text-[11px] font-medium tracking-[0.14em] text-[#5C5349] uppercase transition-all hover:border-[#B99A72] hover:text-[#2C2620]"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Top</span>
          </a>
        </div>
      </motion.div>
    </footer>
  )
}
