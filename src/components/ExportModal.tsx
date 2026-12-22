import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Download, Smartphone, Image as ImageIcon, Loader2, Check } from 'lucide-react'
import type { BoardState, ThemeId, VisionCardItem } from '../types/vision'
import { THEME_LIST } from '../data/visionData'
import {
  downloadCanvasAsPng,
  renderBoardSnapshotCanvas,
  renderMobileWallpaperCanvas,
} from '../utils/exportBoard'

interface ExportModalProps {
  open: boolean
  initialTab: 'board' | 'wallpaper'
  cards: VisionCardItem[]
  wallpaperTheme: BoardState['wallpaperTheme']
  onWallpaperThemeChange: (theme: BoardState['wallpaperTheme']) => void
  onClose: () => void
}

const PALETTE_SWATCHES: { id: BoardState['wallpaperTheme']; label: string; color: string }[] = [
  { id: 'ivory', label: 'Warm Ivory', color: '#F5F0E8' },
  { id: 'sage', label: 'Muted Sage', color: '#B9C5B5' },
  { id: 'lavender', label: 'Soft Lavender', color: '#C6B8D8' },
  { id: 'champagne', label: 'Champagne Gold', color: '#D9C7AE' },
]

export function ExportModal({
  open,
  initialTab,
  cards,
  wallpaperTheme,
  onWallpaperThemeChange,
  onClose,
}: ExportModalProps) {
  const [tab, setTab] = useState<'board' | 'wallpaper'>(initialTab)
  const [boardFilter, setBoardFilter] = useState<ThemeId | 'all'>('all')
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [exported, setExported] = useState(false)
  const [selectedSlotIds, setSelectedSlotIds] = useState<string[]>([
    'money-villa',
    'car-chiron',
    'rome-colosseum',
    'fuji-sunrise',
    'health-morning',
    'success-workspace',
  ])

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab, open])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  // Regenerate live preview whenever settings change
  useEffect(() => {
    if (!open) return
    let cancelled = false
    setLoading(true)
    setExported(false)

    const run = async () => {
      try {
        const canvas =
          tab === 'wallpaper'
            ? await renderMobileWallpaperCanvas(cards, wallpaperTheme, selectedSlotIds)
            : await renderBoardSnapshotCanvas(cards, boardFilter, wallpaperTheme)
        if (!cancelled) {
          setPreviewUrl(canvas.toDataURL('image/png', 0.92))
        }
      } catch (err) {
        console.error('Export preview failed:', err)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()

    return () => {
      cancelled = true
    }
  }, [open, tab, boardFilter, wallpaperTheme, selectedSlotIds, cards])

  const handleDownload = async () => {
    setLoading(true)
    try {
      if (tab === 'wallpaper') {
        const canvas = await renderMobileWallpaperCanvas(cards, wallpaperTheme, selectedSlotIds)
        downloadCanvasAsPng(canvas, `2027-vision-board-wallpaper-9x16-${wallpaperTheme}.png`)
      } else {
        const canvas = await renderBoardSnapshotCanvas(cards, boardFilter, wallpaperTheme)
        const suffix = boardFilter === 'all' ? 'full' : boardFilter
        downloadCanvasAsPng(canvas, `2027-vision-board-${suffix}.png`)
      }
      setExported(true)
      setTimeout(() => setExported(false), 2600)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1F1A15]/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Export Vision Board"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-[28px] border border-[#D9C7AE]/60 bg-[#F5F0E8] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D9C7AE]/50 px-6 py-4 sm:px-8">
              <div>
                <span className="text-[9.5px] font-medium tracking-[0.26em] text-[#B99A72] uppercase">
                  Save & Download
                </span>
                <h3 className="font-editorial text-2xl font-light text-[#2C2620] sm:text-3xl">
                  Export 2027 Vision Board
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D9C7AE] bg-[#FFFDF9] text-[#5C5349] transition-colors hover:text-[#2C2620]"
                aria-label="Close export dialog"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
              {/* Left: Controls */}
              <div className="flex flex-col justify-between gap-6 border-b border-[#D9C7AE]/45 p-6 md:col-span-5 md:border-r md:border-b-0 sm:p-7">
                <div className="space-y-6">
                  {/* Format Tabs */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-full border border-[#D9C7AE]/70 bg-[#FFFDF9]/80 p-1">
                    <button
                      type="button"
                      onClick={() => setTab('board')}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-medium transition-all ${
                        tab === 'board'
                          ? 'bg-[#2C2620] text-[#F5F0E8]'
                          : 'text-[#5C5349] hover:text-[#2C2620]'
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>Board PNG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab('wallpaper')}
                      className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-medium transition-all ${
                        tab === 'wallpaper'
                          ? 'bg-[#2C2620] text-[#F5F0E8]'
                          : 'text-[#5C5349] hover:text-[#2C2620]'
                      }`}
                    >
                      <Smartphone className="h-3.5 w-3.5" />
                      <span>9:16 Wallpaper</span>
                    </button>
                  </div>

                  {/* Palette Selector */}
                  <div>
                    <label className="mb-2.5 block text-[10px] font-medium tracking-[0.2em] text-[#84786B] uppercase">
                      Backdrop Palette
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {PALETTE_SWATCHES.map((swatch) => (
                        <button
                          key={swatch.id}
                          type="button"
                          onClick={() => onWallpaperThemeChange(swatch.id)}
                          className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2 text-left text-[11.5px] transition-all ${
                            wallpaperTheme === swatch.id
                              ? 'border-[#B99A72] bg-white font-medium text-[#2C2620] shadow-sm'
                              : 'border-[#D9C7AE]/60 bg-[#FFFDF9]/60 text-[#5C5349] hover:border-[#B99A72]/60'
                          }`}
                        >
                          <span
                            className="h-4 w-4 shrink-0 rounded-full border border-[#2C2620]/15"
                            style={{ backgroundColor: swatch.color }}
                          />
                          <span className="truncate">{swatch.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {tab === 'board' ? (
                    <div>
                      <label className="mb-2.5 block text-[10px] font-medium tracking-[0.2em] text-[#84786B] uppercase">
                        Export Composition
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => setBoardFilter('all')}
                          className={`cursor-pointer rounded-full border px-3 py-1.5 text-[10.5px] transition-all ${
                            boardFilter === 'all'
                              ? 'border-[#2C2620] bg-[#2C2620] text-[#F5F0E8]'
                              : 'border-[#D9C7AE] bg-[#FFFDF9] text-[#5C5349]'
                          }`}
                        >
                          All Six Themes
                        </button>
                        {THEME_LIST.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setBoardFilter(t.id)}
                            className={`cursor-pointer rounded-full border px-3 py-1.5 text-[10px] tracking-[0.06em] transition-all ${
                              boardFilter === t.id
                                ? 'border-[#2C2620] bg-[#2C2620] text-[#F5F0E8]'
                                : 'border-[#D9C7AE] bg-[#FFFDF9] text-[#5C5349]'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                      <p className="mt-3 text-[11.5px] leading-relaxed text-[#84786B]">
                        Rendered at crisp 2400 × 1500 px desktop resolution ready for display, sharing, or print framing.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <label className="mb-2.5 block text-[10px] font-medium tracking-[0.2em] text-[#84786B] uppercase">
                        Choose Featured Photo Per Theme
                      </label>
                      <div className="space-y-2">
                        {THEME_LIST.map((theme, idx) => {
                          const options = cards.filter((c) => c.themeId === theme.id)
                          return (
                            <div
                              key={theme.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-[#D9C7AE]/50 bg-[#FFFDF9]/75 px-3 py-1.5"
                            >
                              <span className="shrink-0 text-[9.5px] font-medium tracking-[0.14em] text-[#5C5349] uppercase">
                                {theme.label}
                              </span>
                              <select
                                value={selectedSlotIds[idx]}
                                onChange={(e) => {
                                  const next = [...selectedSlotIds]
                                  next[idx] = e.target.value
                                  setSelectedSlotIds(next)
                                }}
                                className="max-w-[155px] cursor-pointer truncate bg-transparent text-right text-[11px] font-medium text-[#2C2620] focus:outline-none"
                              >
                                {options.map((opt) => (
                                  <option key={opt.id} value={opt.id}>
                                    {opt.title}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )
                        })}
                      </div>
                      <p className="mt-3 text-[11.5px] leading-relaxed text-[#84786B]">
                        Exact 1080 × 1920 px (9:16) with safe top breathing room for your smartphone lock-screen clock.
                      </p>
                    </div>
                  )}
                </div>

                {/* Download CTA */}
                <button
                  type="button"
                  disabled={loading}
                  onClick={handleDownload}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2C2620] px-6 py-3.5 text-[11px] font-medium tracking-[0.18em] text-[#F5F0E8] uppercase shadow-lg transition-all hover:bg-[#3F362E] disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin text-[#D9C7AE]" />
                      <span>Rendering…</span>
                    </>
                  ) : exported ? (
                    <>
                      <Check className="h-4 w-4 text-[#B9C5B5]" />
                      <span>Downloaded</span>
                    </>
                  ) : (
                    <>
                      <Download className="h-4 w-4 text-[#D9C7AE]" />
                      <span>
                        {tab === 'wallpaper' ? 'Download 9:16 Wallpaper' : 'Download Board PNG'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Right: Live Preview */}
              <div className="flex items-center justify-center bg-[#EDE5D8]/75 p-6 md:col-span-7 sm:p-8">
                {loading && !previewUrl ? (
                  <div className="flex flex-col items-center gap-3 text-[#84786B]">
                    <Loader2 className="h-6 w-6 animate-spin text-[#B99A72]" />
                    <span className="text-xs tracking-[0.16em] uppercase">Composing preview…</span>
                  </div>
                ) : tab === 'wallpaper' ? (
                  <div className="relative flex aspect-[9/16] max-h-[64vh] w-auto overflow-hidden rounded-[34px] border-[6px] border-[#2C2620]/90 bg-[#F5F0E8] shadow-[0_28px_60px_-20px_rgba(44,38,32,0.45)]">
                    {/* Subtle phone notch bar */}
                    <div className="absolute top-2.5 left-1/2 z-10 h-3.5 w-16 -translate-x-1/2 rounded-full bg-[#2C2620]/85" />
                    {/* Subtle clock preview indicator */}
                    <div className="pointer-events-none absolute top-8 inset-x-0 z-10 text-center text-[#2C2620]/30">
                      <span className="font-sans text-[28px] font-light tracking-tight">07:20</span>
                    </div>
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="9:16 mobile wallpaper preview"
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                ) : (
                  <div className="overflow-hidden rounded-2xl border border-[#D9C7AE]/80 bg-white shadow-[0_22px_50px_-22px_rgba(44,38,32,0.3)]">
                    {previewUrl && (
                      <img
                        src={previewUrl}
                        alt="2027 vision board snapshot preview"
                        className="max-h-[58vh] w-auto object-contain"
                      />
                    )}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
