/**
 * JagotaTooltip
 *
 * M3 Tooltip — wraps MUI Tooltip with Jagota design tokens.
 * Dark inverse-surface background, no shadow, extraSmall radius (4px).
 *
 * ─── Variants ────────────────────────────────────────────────────────────────
 *   plain (default) → single-line hint (max 1 line)
 *   rich            → multi-line content with optional title + action button
 *
 * @example
 * // Plain tooltip
 * <JagotaTooltip title="Delete item">
 *   <IconButton><DeleteIcon /></IconButton>
 * </JagotaTooltip>
 *
 * // Rich tooltip
 * <JagotaTooltip
 *   variant="rich"
 *   title="Performance Score"
 *   description="Score is calculated from the last 30 days of activity."
 *   action={<button onClick={openDocs}>Learn more</button>}
 * >
 *   <InfoIcon />
 * </JagotaTooltip>
 *
 * // Controlled
 * <JagotaTooltip title="Copied!" open={showTip} onClose={() => setShowTip(false)}>
 *   <button>Copy</button>
 * </JagotaTooltip>
 */

import React        from 'react'
import MuiTooltip, { type TooltipProps as MuiTooltipProps } from '@mui/material/Tooltip'
import Box          from '@mui/material/Box'
import Typography   from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'
import { cornerRadius } from '../../foundation/tokens/shape'
import { fontFamily, fontWeight, typeScale } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface JagotaTooltipProps
  extends Omit<MuiTooltipProps, 'title'> {
  /** Tooltip text (plain) or headline (rich) */
  title:        React.ReactNode
  /** Rich variant: body text */
  description?: string
  /** Rich variant: action element (e.g. a link or button) */
  action?:      React.ReactNode
  /** plain = single line, rich = card-style */
  variant?:     'plain' | 'rich'
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaTooltip({
  title,
  description,
  action,
  variant  = 'plain',
  children,
  ...props
}: JagotaTooltipProps) {
  const theme = useTheme()
  const p     = theme.palette as any

  // Plain tooltip colors — inverse surface
  const inverseSurface   = p.inverseSurface    ?? '#2E303B'
  const inverseOnSurface = p.inverseOnSurface  ?? '#F0EFFE'
  const inversePrimary   = p.inversePrimary    ?? '#BAC3FF'

  // Rich tooltip colors — surface container
  const richBg     = p.surfaceContainerLowest ?? '#FFFFFF'
  const richBorder  = p.outlineVariant         ?? '#C4C5DA'
  const richTitle   = p.onSurface              ?? '#191B25'
  const richBody    = p.onSurfaceVariant        ?? '#434657'
  const richAction  = p.primary                ?? '#0743FF'

  // ── Rich tooltip content ────────────────────────────────────────────────
  const richContent = (
    <Box sx={{
      backgroundColor: richBg,
      border:         `1px solid ${richBorder}`,
      borderRadius:   `${cornerRadius.medium}px`,
      padding:        '12px 16px',
      maxWidth:       320,
      display:        'flex', flexDirection: 'column', gap: '4px',
    }}>
      <Typography sx={{
        fontFamily:  fontFamily.plain,
        fontSize:    `${typeScale.titleSmall.fontSize}px`,
        fontWeight:  fontWeight.medium,
        color:       richTitle,
        lineHeight:  `${typeScale.titleSmall.lineHeight}px`,
      }}>
        {title}
      </Typography>
      {description && (
        <Typography sx={{
          fontFamily:  fontFamily.plain,
          fontSize:    `${typeScale.bodySmall.fontSize}px`,
          color:       richBody,
          lineHeight:  `${typeScale.bodySmall.lineHeight}px`,
          fontWeight:  fontWeight.regular,
        }}>
          {description}
        </Typography>
      )}
      {action && (
        <Box sx={{
          mt: '8px',
          '& button, & a': {
            fontFamily:  fontFamily.plain,
            fontSize:    `${typeScale.labelLarge.fontSize}px`,
            fontWeight:  fontWeight.medium,
            color:       richAction,
            background:  'none',
            border:      'none',
            cursor:      'pointer',
            padding:     '4px 0',
            textDecoration: 'none',
            '&:hover': { opacity: 0.80 },
          },
        }}>
          {action}
        </Box>
      )}
    </Box>
  )

  if (variant === 'rich') {
    return (
      <MuiTooltip
        title={richContent}
        componentsProps={{
          tooltip: {
            sx: {
              backgroundColor: 'transparent',
              padding: 0,
              maxWidth: 'none',
              boxShadow: 'none',
            },
          },
          arrow: { sx: { display: 'none' } },
        }}
        {...props}
      >
        {children}
      </MuiTooltip>
    )
  }

  // ── Plain tooltip ───────────────────────────────────────────────────────
  return (
    <MuiTooltip
      title={title}
      componentsProps={{
        tooltip: {
          sx: {
            backgroundColor: inverseSurface,
            color:           inverseOnSurface,
            borderRadius:    `${cornerRadius.extraSmall}px`,
            fontSize:        `${typeScale.bodySmall.fontSize}px`,
            fontFamily:      fontFamily.plain,
            fontWeight:      fontWeight.regular,
            lineHeight:      `${typeScale.bodySmall.lineHeight}px`,
            padding:         '4px 8px',
            boxShadow:       'none',
            maxWidth:        200,
          },
        },
        arrow: {
          sx: { color: inverseSurface },
        },
      }}
      {...props}
    >
      {children}
    </MuiTooltip>
  )
}

export default JagotaTooltip
