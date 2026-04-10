/**
 * JagotaCarousel
 *
 * Horizontal carousel / slider component.
 * Swipeable on touch, arrow-navigable on desktop.
 * Follows Jagota Design: no shadows, surface color tokens.
 *
 * ─── Variants ────────────────────────────────────────────────────────────────
 *
 *   default   → card-width slides, shows partial next/prev cards
 *   fullWidth → each slide fills full container width
 *
 * @example
 * <JagotaCarousel>
 *   <img src="/slide1.jpg" alt="Slide 1" />
 *   <img src="/slide2.jpg" alt="Slide 2" />
 *   <img src="/slide3.jpg" alt="Slide 3" />
 * </JagotaCarousel>
 *
 * // Custom card slides:
 * <JagotaCarousel showDots showArrows gap={16}>
 *   {items.map(item => <ProductCard key={item.id} {...item} />)}
 * </JagotaCarousel>
 */

import React, {
  useState, useRef, useCallback,
  Children, type ReactNode,
} from 'react'
import { useTheme }   from '@mui/material/styles'
import Box            from '@mui/material/Box'
import { cornerRadius } from '../../foundation/tokens/shape'

// ─────────────────────────────────────────────────────────────────────────────
// ICONS
// ─────────────────────────────────────────────────────────────────────────────

const ChevronLeftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
)

const ChevronRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface JagotaCarouselProps {
  children:      ReactNode
  /** Gap between slides in px */
  gap?:          number
  /** Show prev/next arrow buttons */
  showArrows?:   boolean
  /** Show dot indicator at bottom */
  showDots?:     boolean
  /** Auto-advance interval in ms. 0 = disabled */
  autoPlay?:     number
  /** Slide width — 'auto' fits content, number = fixed px, 'full' = 100% */
  slideWidth?:   'auto' | 'full' | number
  /** Additional sx for the outer container */
  sx?:           React.ComponentProps<typeof Box>['sx']
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaCarousel({
  children,
  gap        = 16,
  showArrows = true,
  showDots   = true,
  autoPlay   = 0,
  slideWidth = 'auto',
  sx,
}: JagotaCarouselProps) {
  const theme  = useTheme()
  const p      = theme.palette as any

  const slides      = Children.toArray(children)
  const count       = slides.length
  const [current, setCurrent] = useState(0)
  const trackRef    = useRef<HTMLDivElement>(null)

  // Touch swipe
  const touchStartX = useRef<number>(0)
  const touchEndX   = useRef<number>(0)

  const prev = useCallback(() => setCurrent(c => (c - 1 + count) % count), [count])
  const next = useCallback(() => setCurrent(c => (c + 1) % count),         [count])

  // Auto-play
  React.useEffect(() => {
    if (!autoPlay) return
    const id = setInterval(next, autoPlay)
    return () => clearInterval(id)
  }, [autoPlay, next])

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX
    const diff = touchStartX.current - touchEndX.current
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
  }

  // Colors
  const arrowBg     = p.surfaceContainerLowest ?? '#FFFFFF'
  const arrowBorder = p.outlineVariant         ?? '#C4C5DA'
  const arrowColor  = p.onSurfaceVariant       ?? '#434657'
  const dotActive   = p.primary                ?? '#0743FF'
  const dotInactive = p.outlineVariant         ?? '#C4C5DA'

  const slideW =
    slideWidth === 'full' ? '100%'
    : slideWidth === 'auto' ? 'auto'
    : `${slideWidth}px`

  return (
    <Box sx={{ position: 'relative', width: '100%', ...(Array.isArray(sx) ? Object.assign({}, ...sx) : sx) }}>

      {/* ── Track ──────────────────────────────────────────────────────── */}
      <Box
        ref={trackRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        sx={{ overflow: 'hidden', borderRadius: `${cornerRadius.medium}px`, width: '100%' }}
      >
        <Box sx={{
          display: 'flex',
          gap:     `${gap}px`,
          transform: `translateX(calc(-${current * 100}% - ${current * gap}px))`,
          transition: 'transform 320ms cubic-bezier(0.2, 0, 0, 1)',
          willChange: 'transform',
        }}>
          {slides.map((slide, i) => (
            <Box
              key={i}
              aria-hidden={i !== current}
              sx={{
                flexShrink: 0,
                width: slideW === 'auto' ? 'max-content' : slideW === '100%' ? '100%' : slideW,
                minWidth: slideWidth === 'full' ? '100%' : undefined,
              }}
            >
              {slide}
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Arrows ─────────────────────────────────────────────────────── */}
      {showArrows && count > 1 && (
        <>
          {/* Prev */}
          <Box
            component="button"
            onClick={prev}
            aria-label="Previous slide"
            sx={{
              position: 'absolute', left: 12, top: '50%',
              transform: 'translateY(-50%)',
              width: 36, height: 36,
              borderRadius: `${cornerRadius.full}px`,
              border: `1px solid ${arrowBorder}`,
              backgroundColor: arrowBg,
              color: arrowColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
              transition: 'opacity 150ms',
              '&:hover': { opacity: 0.80 },
            }}
          >
            <ChevronLeftIcon />
          </Box>
          {/* Next */}
          <Box
            component="button"
            onClick={next}
            aria-label="Next slide"
            sx={{
              position: 'absolute', right: 12, top: '50%',
              transform: 'translateY(-50%)',
              width: 36, height: 36,
              borderRadius: `${cornerRadius.full}px`,
              border: `1px solid ${arrowBorder}`,
              backgroundColor: arrowBg,
              color: arrowColor,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
              zIndex: 2,
              transition: 'opacity 150ms',
              '&:hover': { opacity: 0.80 },
            }}
          >
            <ChevronRightIcon />
          </Box>
        </>
      )}

      {/* ── Dots ───────────────────────────────────────────────────────── */}
      {showDots && count > 1 && (
        <Box sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: '6px',
          mt: '12px',
        }}>
          {slides.map((_, i) => (
            <Box
              key={i}
              component="button"
              onClick={() => setCurrent(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === current}
              sx={{
                width:  i === current ? 20 : 8,
                height: 8,
                borderRadius: `${cornerRadius.full}px`,
                backgroundColor: i === current ? dotActive : dotInactive,
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                transition: 'all 250ms cubic-bezier(0.2, 0, 0, 1)',
              }}
            />
          ))}
        </Box>
      )}
    </Box>
  )
}

export default JagotaCarousel
