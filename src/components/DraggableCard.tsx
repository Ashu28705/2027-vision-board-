import { useRef, useState } from 'react'
import { Expand, GripVertical, RotateCcw } from 'lucide-react'
import type { BoardState, CardLayout, VisionCardItem } from '../types/vision'

interface DraggableCardProps {
  card: VisionCardItem
  layout: CardLayout
  viewMode: BoardState['viewMode']
  showCaptionsGlobal: boolean
  isGarage?: boolean
  onLayoutChange: (id: string, patch: Partial<CardLayout>) => void
  onBringToFront: (id: string) => void
  onResetSingle: (id: string) => void
  onOpenLightbox: (id: string) => void
  onReorderSwap?: (sourceId: string, targetId: string) => void
}

export function DraggableCard({
  card,
  layout,
  viewMode,
  showCaptionsGlobal,
  isGarage = false,
  onLayoutChange,
  onBringToFront,
  onResetSingle,
  onOpenLightbox,
  onReorderSwap,
}: DraggableCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isResizing, setIsResizing] = useState(false)
  const [tappedOpen, setTappedOpen] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgFailed, setImgFailed] = useState(false)

  const dragStartRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origDx: number
    origDy: number
    moved: boolean
  } | null>(null)

  const resizeStartRef = useRef<{
    pointerId: number
    startX: number
    startY: number
    origW: number
    origH: number
  } | null>(null)

  const isMoved =
    Math.abs(layout.dx) > 4 ||
    Math.abs(layout.dy) > 4 ||
    Math.abs(layout.width - card.defaultLayout.width) > 4 ||
    Math.abs(layout.height - card.defaultLayout.height) > 4

  // --- Scrapbook Pointer Drag ---
  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (viewMode !== 'scrapbook') return
    // Ignore button / resize handle clicks
    if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).dataset.resizeHandle) {
      return
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    onBringToFront(card.id)
    setIsDragging(true)
    dragStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origDx: layout.dx,
      origDy: layout.dy,
      moved: false,
    }
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (dragStartRef.current && dragStartRef.current.pointerId === e.pointerId) {
      const deltaX = e.clientX - dragStartRef.current.startX
      const deltaY = e.clientY - dragStartRef.current.startY
      if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) {
        dragStartRef.current.moved = true
      }
      onLayoutChange(card.id, {
        dx: Math.max(-420, Math.min(420, dragStartRef.current.origDx + deltaX)),
        dy: Math.max(-280, Math.min(280, dragStartRef.current.origDy + deltaY)),
      })
    } else if (resizeStartRef.current && resizeStartRef.current.pointerId === e.pointerId) {
      const deltaX = e.clientX - resizeStartRef.current.startX
      const deltaY = e.clientY - resizeStartRef.current.startY
      const nextW = Math.max(210, Math.min(680, resizeStartRef.current.origW + deltaX))
      const nextH = Math.max(190, Math.min(580, resizeStartRef.current.origH + deltaY))
      onLayoutChange(card.id, { width: nextW, height: nextH })
    }
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLElement>) => {
    if (dragStartRef.current && dragStartRef.current.pointerId === e.pointerId) {
      const moved = dragStartRef.current.moved
      dragStartRef.current = null
      setIsDragging(false)
      if (!moved) {
        setTappedOpen((prev) => !prev)
      }
    }
    if (resizeStartRef.current && resizeStartRef.current.pointerId === e.pointerId) {
      resizeStartRef.current = null
      setIsResizing(false)
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  // --- Corner Resize Handle ---
  const handleResizeDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'scrapbook') return
    e.stopPropagation()
    e.currentTarget.setPointerCapture(e.pointerId)
    onBringToFront(card.id)
    setIsResizing(true)
    resizeStartRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origW: layout.width,
      origH: layout.height,
    }
  }

  const handleResizeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!resizeStartRef.current || resizeStartRef.current.pointerId !== e.pointerId) return
    e.stopPropagation()
    const deltaX = e.clientX - resizeStartRef.current.startX
    const deltaY = e.clientY - resizeStartRef.current.startY
    onLayoutChange(card.id, {
      width: Math.max(210, Math.min(680, resizeStartRef.current.origW + deltaX)),
      height: Math.max(190, Math.min(580, resizeStartRef.current.origH + deltaY)),
    })
  }

  const handleResizeUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (resizeStartRef.current && resizeStartRef.current.pointerId === e.pointerId) {
      e.stopPropagation()
      resizeStartRef.current = null
      setIsResizing(false)
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId)
      }
    }
  }

  // --- Editorial Grid Drag-to-Reorder ---
  const handleHtmlDragStart = (e: React.DragEvent<HTMLElement>) => {
    if (viewMode !== 'editorial') return
    e.dataTransfer.setData('text/plain', card.id)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleHtmlDragOver = (e: React.DragEvent<HTMLElement>) => {
    if (viewMode !== 'editorial') return
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleHtmlDrop = (e: React.DragEvent<HTMLElement>) => {
    if (viewMode !== 'editorial') return
    e.preventDefault()
    setIsDragOver(false)
    const sourceId = e.dataTransfer.getData('text/plain')
    if (sourceId && sourceId !== card.id && onReorderSwap) {
      onReorderSwap(sourceId, card.id)
    }
  }

  const captionVisible = showCaptionsGlobal || tappedOpen

  const cardStyle: React.CSSProperties =
    viewMode === 'scrapbook'
      ? {
          transform: `translate3d(${layout.dx}px, ${layout.dy}px, 0) rotate(${
            isDragging || isResizing ? 0 : layout.rotate
          }deg)`,
          zIndex: isDragging || isResizing ? 45 : layout.zIndex,
          ['--card-w' as string]: `${layout.width}px`,
          ['--card-h' as string]: `${layout.height}px`,
        }
      : {
          zIndex: 1,
        }

  return (
    <article
      draggable={viewMode === 'editorial'}
      onDragStart={handleHtmlDragStart}
      onDragOver={handleHtmlDragOver}
      onDragLeave={() => setIsDragOver(false)}
      onDrop={handleHtmlDrop}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDoubleClick={() => onOpenLightbox(card.id)}
      style={cardStyle}
      className={`group glass-card relative flex flex-col overflow-hidden rounded-[24px] p-2.5 select-none transition-shadow duration-300 ${
        viewMode === 'scrapbook'
          ? 'w-full cursor-grab touch-none active:cursor-grabbing sm:w-[var(--card-w)]'
          : 'w-full cursor-move'
      } ${isDragging || isResizing ? 'glass-card-active' : ''} ${
        isDragOver ? 'ring-2 ring-[#B99A72] ring-offset-2 ring-offset-[#F5F0E8]' : ''
      }`}
    >
      {/* Photo Frame */}
      <div
        className={`relative w-full overflow-hidden rounded-[18px] bg-[#EDE5D8] ${
          viewMode === 'scrapbook'
            ? 'h-[240px] sm:h-[calc(var(--card-h)-68px)]'
            : isGarage
              ? 'aspect-[16/10]'
              : 'aspect-[4/3]'
        }`}
      >
        {!imgLoaded && !imgFailed && <div className="skeleton-shimmer absolute inset-0" />}

        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EDE5D8] to-[#D9C7AE]/60 px-6 text-center">
            <span className="font-editorial text-xl text-[#2C2620]">{card.title}</span>
            <span className="mt-1 text-[11px] text-[#84786B]">{card.locationOrTag}</span>
          </div>
        ) : (
          <img
            src={card.image}
            alt={card.title}
            loading="lazy"
            draggable={false}
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgFailed(true)}
            className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {/* Top floating controls */}
        <div className="absolute top-2.5 right-2.5 left-2.5 flex items-center justify-between opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#F5F0E8]/90 px-2.5 py-1 text-[9.5px] font-medium tracking-[0.14em] text-[#2C2620] uppercase backdrop-blur-md">
            <GripVertical className="h-3 w-3 text-[#B99A72]" />
            {card.locationOrTag}
          </span>

          <div className="flex items-center gap-1.5">
            {isMoved && viewMode === 'scrapbook' && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  onResetSingle(card.id)
                }}
                title="Reset card position & size"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#F5F0E8]/90 text-[#5C5349] backdrop-blur-md transition-colors hover:bg-white hover:text-[#2C2620]"
                aria-label="Reset card"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                onOpenLightbox(card.id)
              }}
              title="Open fullscreen view"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[#F5F0E8]/90 text-[#2C2620] backdrop-blur-md transition-colors hover:bg-white"
              aria-label={`View ${card.title} fullscreen`}
            >
              <Expand className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Hover / Tap Caption Overlay */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#241E18]/86 via-[#241E18]/50 to-transparent px-4 pt-12 pb-3.5 transition-all duration-400 ${
            captionVisible
              ? 'translate-y-0 opacity-100'
              : 'translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'
          }`}
        >
          <p className="text-[12px] leading-relaxed text-[#F5F0E8]/95">{card.caption}</p>
          {card.spec && (
            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#F5F0E8]/20 pt-2 text-[10px] tracking-[0.12em] text-[#D9C7AE] uppercase">
              <span>{card.spec.year}</span>
              <span>·</span>
              <span>{card.spec.power}</span>
              <span>·</span>
              <span>{card.spec.origin}</span>
            </div>
          )}
        </div>
      </div>

      {/* Editorial Footer Bar */}
      <div className="flex items-center justify-between gap-2 px-2 pt-3 pb-1">
        <div className="min-w-0">
          <h3 className="font-editorial truncate text-[19px] leading-tight font-medium text-[#2C2620]">
            {card.title}
          </h3>
          {card.spec && (
            <p className="mt-0.5 truncate text-[10px] tracking-[0.12em] text-[#84786B] uppercase">
              {card.spec.engine}
            </p>
          )}
        </div>

        <span className="shrink-0 text-[9.5px] font-medium tracking-[0.18em] text-[#B99A72] uppercase">
          {card.spec ? card.spec.year : card.locationOrTag}
        </span>
      </div>

      {/* Bottom-Right Resize Grip (Scrapbook Mode) */}
      {viewMode === 'scrapbook' && (
        <div
          data-resize-handle="true"
          onPointerDown={handleResizeDown}
          onPointerMove={handleResizeMove}
          onPointerUp={handleResizeUp}
          onPointerCancel={handleResizeUp}
          title="Drag corner to resize"
          aria-label={`Resize ${card.title}`}
          className="absolute right-1.5 bottom-1.5 hidden h-6 w-6 cursor-nwse-resize items-end justify-end rounded-br-[18px] p-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:flex"
        >
          <span className="block h-3 w-3 rounded-br-[4px] border-r-2 border-b-2 border-[#B99A72]" />
        </div>
      )}
    </article>
  )
}
