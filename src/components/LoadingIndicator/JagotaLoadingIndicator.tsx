/**
 * JagotaLoadingIndicator
 *
 * M3 Loading Indicator — two variants matching M3 spec:
 *   circular  → spinning circle (default) — in-component or full-screen overlay
 *   linear    → horizontal progress bar — page-level or list loading
 *
 * Follows Jagota Design: primary color, no shadows.
 *
 * @example
 * // Circular — default, inline
 * <JagotaLoadingIndicator />
 * <JagotaLoadingIndicator size={48} />
 *
 * // Linear — full width progress bar
 * <JagotaLoadingIndicator variant="linear" />
 *
 * // Overlay — centered spinner on a scrim
 * <JagotaLoadingIndicator overlay />
 *
 * // Determinate
 * <JagotaLoadingIndicator variant="circular" value={75} />
 * <JagotaLoadingIndicator variant="linear"   value={40} />
 */

import React               from 'react'
import CircularProgress    from '@mui/material/CircularProgress'
import LinearProgress      from '@mui/material/LinearProgress'
import Box                 from '@mui/material/Box'
import Typography          from '@mui/material/Typography'
import { useTheme }        from '@mui/material/styles'
import { fontFamily, typeScale, fontWeight } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface JagotaLoadingIndicatorProps {
  /** circular = spinner (default), linear = progress bar */
  variant?:   'circular' | 'linear'
  /** Determinate value 0–100. Omit for indeterminate */
  value?:     number
  /** Size in px — circular only */
  size?:      number
  /** Color token — defaults to primary */
  color?:     'primary' | 'secondary' | 'error' | 'inherit'
  /** Show full-screen semi-transparent overlay */
  overlay?:   boolean
  /** Label text below circular, or aria-label for linear */
  label?:     string
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaLoadingIndicator({
  variant  = 'circular',
  value,
  size     = 40,
  color    = 'primary',
  overlay  = false,
  label,
}: JagotaLoadingIndicatorProps) {
  const theme = useTheme()
  const p     = theme.palette as any
  const isIndeterminate = value === undefined

  // ── Circular ────────────────────────────────────────────────────────────
  const circular = (
    <Box sx={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <Box sx={{ position: 'relative', display: 'inline-flex' }}>
        {/* Track (background circle) */}
        <CircularProgress
          variant="determinate"
          value={100}
          size={size}
          sx={{ color: `${p.primary ?? '#0743FF'}1F`, position: 'absolute', top: 0, left: 0 }}
        />
        {/* Active arc */}
        <CircularProgress
          variant={isIndeterminate ? 'indeterminate' : 'determinate'}
          value={value}
          size={size}
          color={color}
          sx={{ color: p.primary ?? theme.palette.primary.main }}
          aria-label={label}
        />
        {/* Percentage text inside (only for determinate) */}
        {!isIndeterminate && (
          <Box sx={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Typography sx={{
              fontSize:   size > 40 ? `${typeScale.labelMedium.fontSize}px` : '10px',
              fontFamily: fontFamily.plain,
              fontWeight: fontWeight.medium,
              color:      p.primary ?? theme.palette.primary.main,
              lineHeight: 1,
            }}>
              {Math.round(value!)}%
            </Typography>
          </Box>
        )}
      </Box>
      {label && isIndeterminate && (
        <Typography sx={{
          fontFamily: fontFamily.plain,
          fontSize:   `${typeScale.bodySmall.fontSize}px`,
          color:      p.onSurfaceVariant ?? '#434657',
        }}>
          {label}
        </Typography>
      )}
    </Box>
  )

  // ── Linear ───────────────────────────────────────────────────────────────
  const linear = (
    <Box sx={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && (
        <Typography sx={{
          fontFamily: fontFamily.plain,
          fontSize:   `${typeScale.bodySmall.fontSize}px`,
          color:      p.onSurfaceVariant ?? '#434657',
        }}>
          {label}
        </Typography>
      )}
      <LinearProgress
        variant={isIndeterminate ? 'indeterminate' : 'determinate'}
        value={value}
        color={color}
        sx={{
          height: 4,
          borderRadius: '2px',
          backgroundColor: `${p.primary ?? '#0743FF'}1F`,
          '& .MuiLinearProgress-bar': {
            borderRadius: '2px',
            backgroundColor: p.primary ?? theme.palette.primary.main,
          },
        }}
        aria-label={label}
      />
      {!isIndeterminate && (
        <Typography sx={{
          fontFamily: fontFamily.plain,
          fontSize:   `${typeScale.bodySmall.fontSize}px`,
          color:      p.onSurfaceVariant ?? '#434657',
          textAlign:  'right',
        }}>
          {Math.round(value!)}%
        </Typography>
      )}
    </Box>
  )

  const content = variant === 'linear' ? linear : circular

  // ── Overlay ──────────────────────────────────────────────────────────────
  if (overlay) {
    return (
      <Box sx={{
        position: 'fixed', inset: 0,
        backgroundColor: 'rgba(0,0,0,0.32)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1400,
      }}>
        <Box sx={{
          backgroundColor: p.surfaceContainerLowest ?? '#FFFFFF',
          borderRadius: '16px',
          padding: '32px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
        }}>
          {circular}
          {label && (
            <Typography sx={{
              fontFamily: fontFamily.plain,
              fontSize:   `${typeScale.bodyMedium.fontSize}px`,
              color:      p.onSurface ?? '#191B25',
            }}>
              {label}
            </Typography>
          )}
        </Box>
      </Box>
    )
  }

  return content
}

export default JagotaLoadingIndicator
