import type { BoardState, ThemeId, VisionCardItem } from '../types/vision'
import { THEME_LIST } from '../data/visionData'

const WALLPAPER_PALETTES: Record<
  BoardState['wallpaperTheme'],
  {
    bgTop: string
    bgMid: string
    bgBottom: string
    accent: string
    accentSoft: string
    ink: string
    inkMuted: string
    cardBg: string
    border: string
  }
> = {
  ivory: {
    bgTop: '#F8F4ED',
    bgMid: '#F5F0E8',
    bgBottom: '#E7DAC6',
    accent: '#B99A72',
    accentSoft: '#D9C7AE',
    ink: '#2C2620',
    inkMuted: '#7B6F61',
    cardBg: 'rgba(255,253,249,0.92)',
    border: 'rgba(185,154,114,0.38)',
  },
  sage: {
    bgTop: '#F2F4EE',
    bgMid: '#ECEFE8',
    bgBottom: '#D6DFD2',
    accent: '#6F806A',
    accentSoft: '#B9C5B5',
    ink: '#242B22',
    inkMuted: '#5D6A59',
    cardBg: 'rgba(253,254,251,0.92)',
    border: 'rgba(111,128,106,0.3)',
  },
  lavender: {
    bgTop: '#F5F2F8',
    bgMid: '#EFEBF3',
    bgBottom: '#DDD4E7',
    accent: '#7D6A96',
    accentSoft: '#C6B8D8',
    ink: '#2A2332',
    inkMuted: '#685D77',
    cardBg: 'rgba(254,252,255,0.92)',
    border: 'rgba(125,106,150,0.28)',
  },
  champagne: {
    bgTop: '#F7F1E5',
    bgMid: '#EDE2CF',
    bgBottom: '#D8C3A5',
    accent: '#9A784C',
    accentSoft: '#B99A72',
    ink: '#2A2218',
    inkMuted: '#6E5E48',
    cardBg: 'rgba(255,252,246,0.92)',
    border: 'rgba(154,120,76,0.35)',
  },
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error(`Failed to load ${src}`))
    img.src = src
  })
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2)
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.arcTo(x + w, y, x + w, y + h, radius)
  ctx.arcTo(x + w, y + h, x, y + h, radius)
  ctx.arcTo(x, y + h, x, y, radius)
  ctx.arcTo(x, y, x + w, y, radius)
  ctx.closePath()
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight
  const boxRatio = w / h
  let sx = 0
  let sy = 0
  let sw = img.naturalWidth
  let sh = img.naturalHeight

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio
    sx = (img.naturalWidth - sw) / 2
  } else {
    sh = img.naturalWidth / boxRatio
    sy = (img.naturalHeight - sh) / 2
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

export async function renderBoardSnapshotCanvas(
  cards: VisionCardItem[],
  themeFilter: ThemeId | 'all' = 'all',
  paletteKey: BoardState['wallpaperTheme'] = 'ivory'
): Promise<HTMLCanvasElement> {
  const width = 2400
  const height = 1500
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas context unavailable')

  const p = WALLPAPER_PALETTES[paletteKey]

  // Soft luxury background gradient
  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, p.bgTop)
  grad.addColorStop(0.55, p.bgMid)
  grad.addColorStop(1, p.bgBottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  // Subtle ambient orbs
  const orb1 = ctx.createRadialGradient(380, 220, 40, 380, 220, 720)
  orb1.addColorStop(0, 'rgba(185,197,181,0.28)')
  orb1.addColorStop(1, 'rgba(185,197,181,0)')
  ctx.fillStyle = orb1
  ctx.fillRect(0, 0, width, height)

  const orb2 = ctx.createRadialGradient(2040, 1220, 60, 2040, 1220, 760)
  orb2.addColorStop(0, 'rgba(198,184,216,0.26)')
  orb2.addColorStop(1, 'rgba(198,184,216,0)')
  ctx.fillStyle = orb2
  ctx.fillRect(0, 0, width, height)

  // Header
  ctx.fillStyle = p.ink
  ctx.textAlign = 'center'
  ctx.font = '300 112px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('2027', width / 2, 148)

  ctx.fillStyle = p.inkMuted
  ctx.font = '400 24px "Plus Jakarta Sans", sans-serif'
  ctx.fillText('A year of growth, freedom and becoming.', width / 2, 198)

  // Pick cards to feature
  const pool =
    themeFilter === 'all'
      ? THEME_LIST.flatMap((t) => {
          const items = cards.filter((c) => c.themeId === t.id)
          return t.id === 'garage' ? items.slice(0, 2) : items.slice(0, 1)
        })
      : cards.filter((c) => c.themeId === themeFilter)

  // If 'all', draw a curated 6-column editorial mosaic with all 6 themes + hero garage car
  const padX = 110
  const startY = 265
  const gridH = 1040
  const gap = 28

  if (themeFilter === 'all') {
    // 6-card upper + lower layout showcasing all 6 themes + garage trio
    const slots = [
      // Row 1
      { x: padX, y: startY, w: 690, h: 495, card: cards.find((c) => c.id === 'money-villa'), label: 'MONEY & FREEDOM' },
      { x: padX + 718, y: startY, w: 744, h: 495, card: cards.find((c) => c.id === 'car-luce') || cards.find((c) => c.id === 'car-chiron'), label: 'DREAM GARAGE' },
      { x: padX + 1490, y: startY, w: 690, h: 495, card: cards.find((c) => c.id === 'rome-colosseum'), label: 'STUDY ABROAD' },
      // Row 2
      { x: padX, y: startY + 523, w: 690, h: 495, card: cards.find((c) => c.id === 'fuji-sunrise'), label: 'SOLO ADVENTURE' },
      { x: padX + 718, y: startY + 523, w: 744, h: 495, card: cards.find((c) => c.id === 'health-morning'), label: 'HEALTH & FITNESS' },
      { x: padX + 1490, y: startY + 523, w: 690, h: 495, card: cards.find((c) => c.id === 'success-workspace'), label: 'SUCCESS' },
    ]

    for (const slot of slots) {
      if (!slot.card) continue
      await drawPolaroidTile(ctx, slot.card, slot.x, slot.y, slot.w, slot.h, slot.label, p)
    }
  } else {
    const count = Math.max(1, pool.length)
    const cols = count <= 2 ? count : count <= 4 ? 2 : count <= 6 ? 3 : 4
    const rows = Math.ceil(count / cols)
    const cellW = (width - padX * 2 - gap * (cols - 1)) / cols
    const cellH = (gridH - gap * (rows - 1)) / rows

    for (let i = 0; i < pool.length; i++) {
      const r = Math.floor(i / cols)
      const c = i % cols
      const x = padX + c * (cellW + gap)
      const y = startY + r * (cellH + gap)
      await drawPolaroidTile(ctx, pool[i], x, y, cellW, cellH, pool[i].title, p)
    }
  }

  // Footer message
  ctx.textAlign = 'center'
  ctx.strokeStyle = p.border
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(width / 2 - 120, 1368)
  ctx.lineTo(width / 2 + 120, 1368)
  ctx.stroke()

  ctx.fillStyle = p.ink
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif'
  ctx.fillText('THE YEAR I TURN MY DREAMS INTO REALITY.', width / 2, 1418)

  return canvas
}

async function drawPolaroidTile(
  ctx: CanvasRenderingContext2D,
  card: VisionCardItem,
  x: number,
  y: number,
  w: number,
  h: number,
  label: string,
  p: (typeof WALLPAPER_PALETTES)['ivory']
) {
  ctx.save()
  ctx.shadowColor = 'rgba(44, 38, 32, 0.14)'
  ctx.shadowBlur = 32
  ctx.shadowOffsetY = 14
  drawRoundedRect(ctx, x, y, w, h, 24)
  ctx.fillStyle = p.cardBg
  ctx.fill()
  ctx.restore()

  ctx.save()
  drawRoundedRect(ctx, x, y, w, h, 24)
  ctx.strokeStyle = p.border
  ctx.lineWidth = 1.5
  ctx.stroke()
  ctx.restore()

  const inset = 18
  const imgX = x + inset
  const imgY = y + inset
  const imgW = w - inset * 2
  const imgH = h - inset * 2 - 58

  ctx.save()
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 16)
  ctx.clip()
  try {
    const img = await loadImage(card.image)
    drawCoverImage(ctx, img, imgX, imgY, imgW, imgH)
  } catch {
    ctx.fillStyle = p.accentSoft
    ctx.fillRect(imgX, imgY, imgW, imgH)
  }
  ctx.restore()

  ctx.fillStyle = p.ink
  ctx.textAlign = 'left'
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillText(label.toUpperCase(), x + 24, y + h - 30)

  ctx.fillStyle = p.inkMuted
  ctx.textAlign = 'right'
  ctx.font = '400 15px "Cormorant Garamond", Georgia, serif'
  ctx.fillText(card.title, x + w - 24, y + h - 30)
}

export async function renderMobileWallpaperCanvas(
  cards: VisionCardItem[],
  paletteKey: BoardState['wallpaperTheme'] = 'ivory',
  customCardIds?: string[]
): Promise<HTMLCanvasElement> {
  // Dedicated 9:16 high-DPI smartphone wallpaper (1080 × 1920)
  const width = 1080
  const height = 1920
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas context unavailable')

  const p = WALLPAPER_PALETTES[paletteKey]

  // Luxury vertical gradient
  const grad = ctx.createLinearGradient(0, 0, width, height)
  grad.addColorStop(0, p.bgTop)
  grad.addColorStop(0.5, p.bgMid)
  grad.addColorStop(1, p.bgBottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, width, height)

  // Soft ambient lighting halos
  const haloTop = ctx.createRadialGradient(220, 320, 20, 220, 320, 560)
  haloTop.addColorStop(0, 'rgba(185,197,181,0.28)')
  haloTop.addColorStop(1, 'rgba(185,197,181,0)')
  ctx.fillStyle = haloTop
  ctx.fillRect(0, 0, width, height)

  const haloBot = ctx.createRadialGradient(860, 1520, 20, 860, 1520, 620)
  haloBot.addColorStop(0, 'rgba(198,184,216,0.28)')
  haloBot.addColorStop(1, 'rgba(198,184,216,0)')
  ctx.fillStyle = haloBot
  ctx.fillRect(0, 0, width, height)

  // Safe top zone for smartphone lock-screen clock (y: 0 -> 340)
  ctx.textAlign = 'center'
  ctx.fillStyle = p.inkMuted
  ctx.font = '400 22px "Plus Jakarta Sans", sans-serif'
  ctx.fillText('VISION BOARD', width / 2, 345)

  ctx.fillStyle = p.ink
  ctx.font = '300 138px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('2027', width / 2, 468)

  ctx.fillStyle = p.inkMuted
  ctx.font = 'italic 300 32px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('A year of growth, freedom and becoming.', width / 2, 520)

  // Resolve 6 curated editorial images (one per theme)
  const defaultIds = [
    'money-villa',
    'car-chiron',
    'rome-colosseum',
    'fuji-sunrise',
    'health-morning',
    'success-workspace',
  ]
  const chosenIds = customCardIds && customCardIds.length === 6 ? customCardIds : defaultIds
  const chosenLabels = [
    'MONEY & FREEDOM',
    'DREAM GARAGE',
    'STUDY ABROAD',
    'SOLO ADVENTURE',
    'HEALTH & FITNESS',
    'SUCCESS',
  ]

  // Staggered editorial 2x3 scrapbook grid in center safe zone (y: 590 -> 1700)
  const marginX = 68
  const colGap = 30
  const rowGap = 34
  const colW = (width - marginX * 2 - colGap) / 2
  const cardH = 338
  const startY = 588

  for (let i = 0; i < 6; i++) {
    const col = i % 2
    const row = Math.floor(i / 2)
    const x = marginX + col * (colW + colGap)
    const staggerY = col === 1 ? 26 : 0
    const y = startY + row * (cardH + rowGap) + staggerY
    const card = cards.find((c) => c.id === chosenIds[i]) || cards[i]
    const angle = col === 0 ? -0.012 : 0.012

    ctx.save()
    ctx.translate(x + colW / 2, y + cardH / 2)
    ctx.rotate(angle)
    ctx.translate(-(x + colW / 2), -(y + cardH / 2))

    ctx.shadowColor = 'rgba(44, 38, 32, 0.16)'
    ctx.shadowBlur = 28
    ctx.shadowOffsetY = 12
    drawRoundedRect(ctx, x, y, colW, cardH, 22)
    ctx.fillStyle = p.cardBg
    ctx.fill()
    ctx.shadowColor = 'transparent'

    drawRoundedRect(ctx, x, y, colW, cardH, 22)
    ctx.strokeStyle = p.border
    ctx.lineWidth = 1.5
    ctx.stroke()

    const inset = 14
    const imgH = cardH - inset * 2 - 42
    ctx.save()
    drawRoundedRect(ctx, x + inset, y + inset, colW - inset * 2, imgH, 14)
    ctx.clip()
    if (card) {
      try {
        const img = await loadImage(card.image)
        drawCoverImage(ctx, img, x + inset, y + inset, colW - inset * 2, imgH)
      } catch {
        ctx.fillStyle = p.accentSoft
        ctx.fillRect(x + inset, y + inset, colW - inset * 2, imgH)
      }
    }
    ctx.restore()

    ctx.fillStyle = p.ink
    ctx.textAlign = 'center'
    ctx.font = '500 16px "Plus Jakarta Sans", sans-serif'
    ctx.fillText(chosenLabels[i], x + colW / 2, y + cardH - 22)

    ctx.restore()
  }

  // Footer message (safely above home indicator bar)
  ctx.strokeStyle = p.border
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.moveTo(width / 2 - 90, 1742)
  ctx.lineTo(width / 2 + 90, 1742)
  ctx.stroke()

  ctx.textAlign = 'center'
  ctx.fillStyle = p.ink
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif'
  ctx.fillText('THE YEAR I TURN MY DREAMS INTO REALITY.', width / 2, 1790)

  ctx.fillStyle = p.inkMuted
  ctx.font = '400 16px "Cormorant Garamond", Georgia, serif'
  ctx.fillText('9 : 16  ·  2027', width / 2, 1826)

  return canvas
}

export function downloadCanvasAsPng(canvas: HTMLCanvasElement, filename: string): void {
  const link = document.createElement('a')
  link.download = filename
  link.href = canvas.toDataURL('image/png', 1.0)
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
