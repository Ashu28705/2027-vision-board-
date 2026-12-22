import type { BoardState, CardLayout } from '../types/vision'
import { INITIAL_CARDS } from '../data/visionData'

const STORAGE_KEY = 'vision-board-2027-state-v1'
export const BOARD_SCHEMA_VERSION = 1

export function getDefaultLayouts(): Record<string, CardLayout> {
  const map: Record<string, CardLayout> = {}
  for (const card of INITIAL_CARDS) {
    map[card.id] = { ...card.defaultLayout }
  }
  return map
}

export function getDefaultBoardState(): BoardState {
  return {
    version: BOARD_SCHEMA_VERSION,
    layouts: getDefaultLayouts(),
    showCaptions: false,
    viewMode: 'scrapbook',
    wallpaperTheme: 'ivory',
    lastSavedAt: new Date().toISOString(),
  }
}

export function loadBoardState(): BoardState {
  const fallback = getDefaultBoardState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return fallback
    const parsed = JSON.parse(raw) as Partial<BoardState>
    if (!parsed || typeof parsed !== 'object') return fallback

    const mergedLayouts: Record<string, CardLayout> = { ...fallback.layouts }
    if (parsed.layouts && typeof parsed.layouts === 'object') {
      for (const card of INITIAL_CARDS) {
        const saved = parsed.layouts[card.id]
        if (saved && typeof saved === 'object') {
          mergedLayouts[card.id] = {
            dx: Number.isFinite(saved.dx) ? saved.dx : card.defaultLayout.dx,
            dy: Number.isFinite(saved.dy) ? saved.dy : card.defaultLayout.dy,
            width: Number.isFinite(saved.width)
              ? Math.min(Math.max(saved.width, 190), 760)
              : card.defaultLayout.width,
            height: Number.isFinite(saved.height)
              ? Math.min(Math.max(saved.height, 180), 680)
              : card.defaultLayout.height,
            rotate: Number.isFinite(saved.rotate) ? saved.rotate : card.defaultLayout.rotate,
            zIndex: Number.isFinite(saved.zIndex) ? saved.zIndex : card.defaultLayout.zIndex,
            order: Number.isFinite(saved.order) ? saved.order : card.defaultLayout.order,
          }
        }
      }
    }

    return {
      version: BOARD_SCHEMA_VERSION,
      layouts: mergedLayouts,
      showCaptions: typeof parsed.showCaptions === 'boolean' ? parsed.showCaptions : false,
      viewMode: parsed.viewMode === 'editorial' ? 'editorial' : 'scrapbook',
      wallpaperTheme:
        parsed.wallpaperTheme === 'sage' ||
        parsed.wallpaperTheme === 'lavender' ||
        parsed.wallpaperTheme === 'champagne'
          ? parsed.wallpaperTheme
          : 'ivory',
      lastSavedAt:
        typeof parsed.lastSavedAt === 'string' ? parsed.lastSavedAt : new Date().toISOString(),
    }
  } catch {
    return fallback
  }
}

export function saveBoardState(state: BoardState): void {
  try {
    const payload: BoardState = {
      ...state,
      version: BOARD_SCHEMA_VERSION,
      lastSavedAt: new Date().toISOString(),
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Storage full or unavailable
  }
}

export function clearBoardState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignore storage errors
  }
}
