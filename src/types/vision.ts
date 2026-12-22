export type ThemeId =
  | 'money'
  | 'garage'
  | 'study'
  | 'adventure'
  | 'health'
  | 'success'

export interface CardLayout {
  /** Horizontal offset relative to resting slot in freeform canvas mode (px) */
  dx: number
  /** Vertical offset relative to resting slot in freeform canvas mode (px) */
  dy: number
  /** Base width on desktop canvas in px */
  width: number
  /** Base height on desktop canvas in px */
  height: number
  /** Subtle scrapbook tilt angle in degrees (-3 to +3) */
  rotate: number
  /** Layer ordering */
  zIndex: number
  /** Column span in editorial grid mode */
  order: number
}

export interface VisionCardItem {
  id: string
  themeId: ThemeId
  title: string
  caption: string
  locationOrTag: string
  image: string
  fallbackImage?: string
  defaultLayout: CardLayout
  aspectRatio?: string
  /** Optional automotive specs for Dream Garage cards */
  spec?: {
    year: string
    engine: string
    power: string
    origin: string
  }
}

export interface ThemeMeta {
  id: ThemeId
  /** Exact required label displayed on the board */
  label: string
  subtitle: string
  description: string
  accent: string
  accentSoft: string
  number: string
  sectionType: 'editorial' | 'garage' | 'immersive'
}

export interface BoardState {
  version: number
  /** Map of card id -> user-customized layout overrides */
  layouts: Record<string, CardLayout>
  /** Global toggle for always showing captions vs reveal on hover/tap */
  showCaptions: boolean
  /** Mode per section or global: scrapbook (drag/resize freely) or editorial grid (drag to reorder) */
  viewMode: 'scrapbook' | 'editorial'
  /** Optional selected wallpaper style for 9:16 export */
  wallpaperTheme: 'ivory' | 'sage' | 'lavender' | 'champagne'
  lastSavedAt: string
}
