import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Eye,
  EyeOff,
  RotateCcw,
  Maximize2,
  Minimize2,
  Download,
  LayoutGrid,
  Move,
  Menu,
  X,
  Smartphone,
} from 'lucide-react'
import { THEME_LIST } from '../data/visionData'
import type { BoardState } from '../types/vision'

interface NavbarProps {
  showCaptions: boolean
  viewMode: BoardState['viewMode']
  isFullscreen: boolean
  onToggleCaptions: () => void
  onToggleViewMode: () => void
  onResetLayout: () => void
  onToggleFullscreen: () => void
  onOpenExport: (tab: 'board' | 'wallpaper') => void
}

export function Navbar({
  showCaptions,
  viewMode,
  isFullscreen,
  onToggleCaptions,
  onToggleViewMode,
  onResetLayout,
  onToggleFullscreen,
  onOpenExport,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-panel border-b border-[#B99A72]/20 py-2.5 shadow-[0_8px_32px_-20px_rgba(44,38,32,0.2)]'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Wordmark */}
          <a
            href="#top"
            className="font-editorial flex items-baseline gap-2.5 text-[#2C2620] transition-opacity hover:opacity-75"
          >
            <span className="text-2xl font-light tracking-[0.14em] sm:text-[26px]">2027</span>
            <span className="hidden text-[10px] font-medium tracking-[0.26em] text-[#84786B] uppercase xl:inline">
              Vision Board
            </span>
          </a>

          {/* Center Theme Navigation (Desktop) */}
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Vision board themes">
            {THEME_LIST.map((theme) => (
              <a
                key={theme.id}
                href={`#${theme.id}`}
                className="group relative text-[10px] font-medium tracking-[0.18em] text-[#5C5349] transition-colors hover:text-[#2C2620]"
              >
                {theme.label}
                <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#B99A72] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Interactive Action Toolbar */}
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={onToggleViewMode}
              title={
                viewMode === 'scrapbook'
                  ? 'Switch to aligned editorial grid'
                  : 'Switch to freeform drag & resize scrapbook'
              }
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9C7AE]/80 bg-[#FFFDF9]/75 px-3 py-1.5 text-[11px] font-medium text-[#3C352E] transition-all hover:border-[#B99A72] hover:bg-white"
            >
              {viewMode === 'scrapbook' ? (
                <>
                  <Move className="h-3.5 w-3.5 text-[#B99A72]" />
                  <span className="hidden md:inline">Scrapbook</span>
                </>
              ) : (
                <>
                  <LayoutGrid className="h-3.5 w-3.5 text-[#B99A72]" />
                  <span className="hidden md:inline">Editorial</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onToggleCaptions}
              title={showCaptions ? 'Reveal captions on hover' : 'Always show captions'}
              className={`flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                showCaptions
                  ? 'border-[#B99A72] bg-[#EDE2D0]/85 text-[#2C2620]'
                  : 'border-[#D9C7AE]/80 bg-[#FFFDF9]/75 text-[#3C352E] hover:border-[#B99A72] hover:bg-white'
              }`}
            >
              {showCaptions ? (
                <Eye className="h-3.5 w-3.5 text-[#9E825E]" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 text-[#84786B]" />
              )}
              <span className="hidden xl:inline">Captions</span>
            </button>

            <button
              type="button"
              onClick={onResetLayout}
              title="Reset board layout"
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9C7AE]/80 bg-[#FFFDF9]/75 p-2 text-[#5C5349] transition-all hover:border-[#B99A72] hover:bg-white hover:text-[#2C2620]"
              aria-label="Reset layout"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen mode'}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9C7AE]/80 bg-[#FFFDF9]/75 p-2 text-[#5C5349] transition-all hover:border-[#B99A72] hover:bg-white hover:text-[#2C2620]"
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => onOpenExport('wallpaper')}
              title="9:16 Mobile Wallpaper Export"
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9C7AE]/90 bg-[#FFFDF9]/85 px-3 py-1.5 text-[11px] font-medium text-[#2C2620] transition-all hover:border-[#B99A72] hover:bg-white"
            >
              <Smartphone className="h-3.5 w-3.5 text-[#B99A72]" />
              <span className="hidden md:inline">9:16</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenExport('board')}
              className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#2C2620] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] text-[#F5F0E8] shadow-sm transition-all hover:bg-[#3F362E]"
            >
              <Download className="h-3.5 w-3.5 text-[#D9C7AE]" />
              <span>Export</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              type="button"
              onClick={() => onOpenExport('wallpaper')}
              className="flex items-center gap-1 rounded-full bg-[#2C2620] px-3 py-1.5 text-[11px] font-medium text-[#F5F0E8]"
              aria-label="Export 9:16 wallpaper"
            >
              <Download className="h-3.5 w-3.5 text-[#D9C7AE]" />
              <span>Export</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-full border border-[#D9C7AE] bg-[#FFFDF9]/90 p-2 text-[#2C2620]"
              aria-label="Open menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-[#2C2620]/30 backdrop-blur-sm sm:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 260 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-0 right-0 flex h-full w-[82vw] max-w-[330px] flex-col justify-between border-l border-[#D9C7AE]/50 bg-[#F5F0E8] p-6 shadow-2xl"
            >
              <div>
                <div className="mb-8 flex items-center justify-between border-b border-[#D9C7AE]/50 pb-4">
                  <span className="font-editorial text-2xl font-light tracking-[0.16em]">2027</span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    className="rounded-full border border-[#D9C7AE] p-1.5 text-[#5C5349]"
                    aria-label="Close menu"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {THEME_LIST.map((theme) => (
                    <a
                      key={theme.id}
                      href={`#${theme.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-2 py-2.5 text-left transition-colors hover:bg-[#EDE5D8]"
                    >
                      <div>
                        <span className="block text-[11px] font-medium tracking-[0.2em] text-[#2C2620]">
                          {theme.label}
                        </span>
                        <span className="font-editorial text-sm italic text-[#84786B]">
                          {theme.subtitle}
                        </span>
                      </div>
                      <span className="font-editorial text-sm text-[#B99A72]">{theme.number}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5 border-t border-[#D9C7AE]/50 pt-5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onToggleCaptions()
                      setMobileOpen(false)
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9C7AE] bg-[#FFFDF9] px-3 py-2.5 text-[11px] font-medium text-[#2C2620]"
                  >
                    {showCaptions ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    <span>{showCaptions ? 'Hide Text' : 'Show Text'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetLayout()
                      setMobileOpen(false)
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#D9C7AE] bg-[#FFFDF9] px-3 py-2.5 text-[11px] font-medium text-[#2C2620]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenExport('wallpaper')
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#B99A72]/60 bg-[#EDE2D0]/70 px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#2C2620]"
                >
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>9:16 Mobile Wallpaper</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenExport('board')
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2C2620] px-4 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#F5F0E8]"
                >
                  <Download className="h-3.5 w-3.5 text-[#D9C7AE]" />
                  <span>Export Board PNG</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
