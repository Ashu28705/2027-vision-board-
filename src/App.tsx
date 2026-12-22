import { useCallback, useEffect, useState } from 'react'
import { INITIAL_CARDS, THEME_LIST } from './data/visionData'
import type { BoardState, CardLayout } from './types/vision'
import {
  clearBoardState,
  getDefaultBoardState,
  loadBoardState,
  saveBoardState,
} from './utils/storage'
import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { VisionSection } from './components/VisionSection'
import { DreamGarageSection } from './components/DreamGarageSection'
import { LightboxModal } from './components/LightboxModal'
import { ExportModal } from './components/ExportModal'
import { FooterSection } from './components/FooterSection'

export function App() {
  const [boardState, setBoardState] = useState<BoardState>(() => loadBoardState())
  const [lightboxId, setLightboxId] = useState<string | null>(null)
  const [exportOpen, setExportOpen] = useState(false)
  const [exportTab, setExportTab] = useState<'board' | 'wallpaper'>('board')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    const timer = window.setTimeout(() => setToast(null), 2400)
    return () => window.clearTimeout(timer)
  }, [])

  // Auto-persist to localStorage
  useEffect(() => {
    const id = window.setTimeout(() => {
      saveBoardState(boardState)
    }, 180)
    return () => window.clearTimeout(id)
  }, [boardState])

  // Sync fullscreen state with browser
  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const handleLayoutChange = useCallback((id: string, patch: Partial<CardLayout>) => {
    setBoardState((prev) => {
      const current = prev.layouts[id] ?? INITIAL_CARDS.find((c) => c.id === id)!.defaultLayout
      return {
        ...prev,
        layouts: {
          ...prev.layouts,
          [id]: { ...current, ...patch },
        },
      }
    })
  }, [])

  const handleBringToFront = useCallback((id: string) => {
    setBoardState((prev) => {
      const maxZ = Math.max(
        1,
        ...Object.values(prev.layouts).map((l) => l.zIndex || 1)
      )
      const current = prev.layouts[id] ?? INITIAL_CARDS.find((c) => c.id === id)!.defaultLayout
      if (current.zIndex === maxZ) return prev
      return {
        ...prev,
        layouts: {
          ...prev.layouts,
          [id]: { ...current, zIndex: maxZ + 1 },
        },
      }
    })
  }, [])

  const handleResetSingle = useCallback(
    (id: string) => {
      const base = INITIAL_CARDS.find((c) => c.id === id)
      if (!base) return
      setBoardState((prev) => ({
        ...prev,
        layouts: {
          ...prev.layouts,
          [id]: { ...base.defaultLayout },
        },
      }))
      showToast(`Reset “${base.title}”`)
    },
    [showToast]
  )

  const handleReorderSwap = useCallback((sourceId: string, targetId: string) => {
    setBoardState((prev) => {
      const a = prev.layouts[sourceId]
      const b = prev.layouts[targetId]
      if (!a || !b) return prev
      return {
        ...prev,
        layouts: {
          ...prev.layouts,
          [sourceId]: { ...a, order: b.order },
          [targetId]: { ...b, order: a.order },
        },
      }
    })
  }, [])

  const handleResetLayout = useCallback(() => {
    clearBoardState()
    setBoardState(getDefaultBoardState())
    showToast('Layout restored to default')
  }, [showToast])

  const handleToggleCaptions = useCallback(() => {
    setBoardState((prev) => {
      const next = !prev.showCaptions
      showToast(next ? 'Captions visible' : 'Captions reveal on hover / tap')
      return { ...prev, showCaptions: next }
    })
  }, [showToast])

  const handleToggleViewMode = useCallback(() => {
    setBoardState((prev) => {
      const next = prev.viewMode === 'scrapbook' ? 'editorial' : 'scrapbook'
      showToast(
        next === 'scrapbook'
          ? 'Scrapbook mode: drag & resize freely'
          : 'Editorial mode: aligned grid, drag to reorder'
      )
      return { ...prev, viewMode: next }
    })
  }, [showToast])

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      showToast('Fullscreen unavailable in this browser context')
    }
  }, [showToast])

  const handleOpenExport = useCallback((tab: 'board' | 'wallpaper') => {
    setExportTab(tab)
    setExportOpen(true)
  }, [])

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <div className="paper-grain" aria-hidden="true" />

      <Navbar
        showCaptions={boardState.showCaptions}
        viewMode={boardState.viewMode}
        isFullscreen={isFullscreen}
        onToggleCaptions={handleToggleCaptions}
        onToggleViewMode={handleToggleViewMode}
        onResetLayout={handleResetLayout}
        onToggleFullscreen={handleToggleFullscreen}
        onOpenExport={handleOpenExport}
      />

      <main>
        <HeroSection
          cards={INITIAL_CARDS}
          onOpenWallpaper={() => handleOpenExport('wallpaper')}
        />

        {THEME_LIST.map((theme) => {
          const sectionCards = INITIAL_CARDS.filter((c) => c.themeId === theme.id)
          if (theme.sectionType === 'garage') {
            return (
              <DreamGarageSection
                key={theme.id}
                theme={theme}
                cards={sectionCards}
                layouts={boardState.layouts}
                viewMode={boardState.viewMode}
                showCaptionsGlobal={boardState.showCaptions}
                onLayoutChange={handleLayoutChange}
                onBringToFront={handleBringToFront}
                onResetSingle={handleResetSingle}
                onOpenLightbox={(id) => setLightboxId(id)}
                onReorderSwap={handleReorderSwap}
              />
            )
          }

          return (
            <VisionSection
              key={theme.id}
              theme={theme}
              cards={sectionCards}
              layouts={boardState.layouts}
              viewMode={boardState.viewMode}
              showCaptionsGlobal={boardState.showCaptions}
              onLayoutChange={handleLayoutChange}
              onBringToFront={handleBringToFront}
              onResetSingle={handleResetSingle}
              onOpenLightbox={(id) => setLightboxId(id)}
              onReorderSwap={handleReorderSwap}
            />
          )
        })}
      </main>

      <FooterSection onOpenExport={handleOpenExport} />

      <LightboxModal
        cards={INITIAL_CARDS}
        activeId={lightboxId}
        onClose={() => setLightboxId(null)}
        onSelect={(id) => setLightboxId(id)}
      />

      <ExportModal
        open={exportOpen}
        initialTab={exportTab}
        cards={INITIAL_CARDS}
        wallpaperTheme={boardState.wallpaperTheme}
        onWallpaperThemeChange={(wallpaperTheme) =>
          setBoardState((prev) => ({ ...prev, wallpaperTheme }))
        }
        onClose={() => setExportOpen(false)}
      />

      {/* Subtle status toast */}
      {toast && (
        <div
          role="status"
          className="no-print fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 rounded-full border border-[#B99A72]/40 bg-[#2C2620]/92 px-5 py-2.5 text-[11px] font-medium tracking-[0.08em] text-[#F5F0E8] shadow-xl backdrop-blur-md"
        >
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
