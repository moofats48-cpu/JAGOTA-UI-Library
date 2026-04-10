/**
 * JagotaSplitButton
 *
 * M3 Split Button — primary action + dropdown menu in one unit.
 * Follows Jagota Design: pill shape (round) or rounded-rect (square),
 * no shadows, surface color tiers for depth.
 *
 * ─── Anatomy ─────────────────────────────────────────────────────────────────
 *
 *  ┌─────────────────────┬──────────┐
 *  │  Primary Action     │  ▾ Menu  │
 *  └─────────────────────┴──────────┘
 *
 * The left side fires `onAction`, the right side opens the dropdown.
 *
 * @example
 * <JagotaSplitButton
 *   label="Save"
 *   options={[
 *     { id: 'save',       label: 'Save' },
 *     { id: 'save-draft', label: 'Save as Draft' },
 *     { id: 'export',     label: 'Export PDF' },
 *   ]}
 *   onAction={() => handleSave()}
 *   onSelect={(id) => handleOption(id)}
 * />
 */

import React, { useState, useRef } from 'react'
import { useTheme }                 from '@mui/material/styles'
import Box                          from '@mui/material/Box'
import Typography                   from '@mui/material/Typography'
import ClickAwayListener            from '@mui/material/ClickAwayListener'
import Paper                        from '@mui/material/Paper'
import { cornerRadius }             from '../../foundation/tokens/shape'
import { fontFamily, fontWeight, typeScale } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface SplitButtonOption {
  id:        string
  label:     string
  disabled?: boolean
}

export type JagotaSplitButtonVariant = 'filled' | 'tonal' | 'outlined'

export interface JagotaSplitButtonProps {
  /** Label for the primary action button */
  label:     string
  /** Dropdown options */
  options:   SplitButtonOption[]
  /** Fires when the primary action button is clicked */
  onAction?: () => void
  /** Fires when an option is selected from the dropdown */
  onSelect?: (id: string) => void
  variant?:  JagotaSplitButtonVariant
  /** round = pill (default), square = 12px rect */
  shape?:    'round' | 'square'
  disabled?: boolean
  size?:     'small' | 'medium'
}

// ─────────────────────────────────────────────────────────────────────────────
// CHEVRON ICON
// ─────────────────────────────────────────────────────────────────────────────

const ChevronDownIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

const CheckIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaSplitButton({
  label,
  options,
  onAction,
  onSelect,
  variant  = 'filled',
  shape    = 'round',
  disabled = false,
  size     = 'medium',
}: JagotaSplitButtonProps) {
  const theme = useTheme()
  const p     = theme.palette as any

  const [open,        setOpen]        = useState(false)
  const [selectedId,  setSelectedId]  = useState<string | null>(null)
  const containerRef                  = useRef<HTMLDivElement>(null)

  // ── Color maps by variant ────────────────────────────────────────────────
  const colors = {
    filled: {
      bg:     p.primary              ?? theme.palette.primary.main,
      fg:     p.onPrimary            ?? '#FFFFFF',
      divider:'rgba(255,255,255,0.30)',
      hoverBg:'rgba(255,255,255,0.10)',
    },
    tonal: {
      bg:     p.secondaryContainer   ?? '#DEE0FF',
      fg:     p.onSecondaryContainer ?? '#2E3F94',
      divider:`${p.onSecondaryContainer ?? '#2E3F94'}40`,
      hoverBg:`${p.onSecondaryContainer ?? '#2E3F94'}14`,
    },
    outlined: {
      bg:     'transparent',
      fg:     p.onSurfaceVariant     ?? '#434657',
      divider: p.outlineVariant      ?? '#C4C5DA',
      hoverBg:`${p.onSurface ?? '#191B25'}0A`,
    },
  }[variant]

  const radius = shape === 'round' ? cornerRadius.full : cornerRadius.medium
  const py     = size === 'small' ? '6px' : '10px'
  const fs     = size === 'small' ? typeScale.labelMedium.fontSize : typeScale.labelLarge.fontSize
  const px     = size === 'small' ? 14 : 20

  // ── Dropdown item bg ─────────────────────────────────────────────────────
  const menuBg        = p.surfaceContainerLowest ?? '#FFFFFF'
  const menuItemColor = p.onSurface              ?? '#191B25'
  const menuBorder    = p.outlineVariant         ?? '#C4C5DA'

  const handleSelect = (id: string) => {
    setSelectedId(id)
    onSelect?.(id)
    setOpen(false)
  }

  const border = variant === 'outlined'
    ? `1.5px solid ${p.outlineVariant ?? '#C4C5DA'}`
    : 'none'

  return (
    <ClickAwayListener onClickAway={() => setOpen(false)}>
      <Box ref={containerRef} sx={{ display: 'inline-flex', position: 'relative' }}>

        {/* ── Split button group ─────────────────────────────────────────── */}
        <Box sx={{
          display: 'flex',
          borderRadius: `${radius}px`,
          overflow: 'hidden',
          border,
          opacity: disabled ? 0.38 : 1,
          pointerEvents: disabled ? 'none' : 'auto',
        }}>

          {/* Primary action */}
          <Box
            component="button"
            onClick={onAction}
            aria-label={label}
            sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              gap: '6px',
              px: `${px}px`,
              py,
              backgroundColor: colors.bg,
              color: colors.fg,
              border: 'none',
              cursor: 'pointer',
              fontFamily: fontFamily.plain,
              fontSize: `${fs}px`,
              fontWeight: fontWeight.medium,
              letterSpacing: `${typeScale.labelLarge.letterSpacing}px`,
              lineHeight: `${typeScale.labelLarge.lineHeight}px`,
              transition: 'opacity 150ms',
              '&:hover': { backgroundColor: colors.hoverBg === 'rgba(255,255,255,0.10)'
                ? `${colors.bg}` : colors.bg, opacity: variant === 'filled' ? 0.92 : 1,
                ...(variant !== 'filled' && { backgroundColor: colors.hoverBg }) },
            }}
          >
            {selectedId && <CheckIcon size={14} />}
            <span>{selectedId
              ? options.find(o => o.id === selectedId)?.label ?? label
              : label
            }</span>
          </Box>

          {/* Divider */}
          <Box sx={{
            width: '1px',
            backgroundColor: colors.divider,
            alignSelf: 'stretch',
            flexShrink: 0,
          }} />

          {/* Dropdown trigger */}
          <Box
            component="button"
            onClick={() => setOpen(v => !v)}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label="More options"
            sx={{
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              px: '10px',
              py,
              backgroundColor: colors.bg,
              color: colors.fg,
              border: 'none',
              cursor: 'pointer',
              transition: 'opacity 150ms',
              '&:hover': { opacity: 0.88 },
            }}
          >
            <ChevronDownIcon size={16} />
          </Box>
        </Box>

        {/* ── Dropdown menu ──────────────────────────────────────────────── */}
        {open && (
          <Box
            role="listbox"
            sx={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              left: 0,
              minWidth: '100%',
              backgroundColor: menuBg,
              border: `1px solid ${menuBorder}`,
              borderRadius: `${cornerRadius.medium}px`,
              zIndex: 1300,
              py: '4px',
              overflow: 'hidden',
            }}
          >
            {options.map(opt => (
              <Box
                key={opt.id}
                role="option"
                aria-selected={selectedId === opt.id}
                onClick={() => !opt.disabled && handleSelect(opt.id)}
                sx={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  px: '16px', py: '10px',
                  cursor: opt.disabled ? 'not-allowed' : 'pointer',
                  opacity: opt.disabled ? 0.38 : 1,
                  color: menuItemColor,
                  fontSize: `${typeScale.bodyMedium.fontSize}px`,
                  fontFamily: fontFamily.plain,
                  fontWeight: selectedId === opt.id ? fontWeight.medium : fontWeight.regular,
                  transition: 'background-color 120ms',
                  '&:hover': !opt.disabled
                    ? { backgroundColor: `${p.primary ?? '#0743FF'}0A` }
                    : {},
                }}
              >
                {selectedId === opt.id
                  ? <CheckIcon size={14} />
                  : <Box sx={{ width: 14 }} />
                }
                <Typography component="span" sx={{
                  fontSize: `${typeScale.bodyMedium.fontSize}px`,
                  fontFamily: fontFamily.plain,
                  fontWeight: selectedId === opt.id ? fontWeight.medium : fontWeight.regular,
                }}>
                  {opt.label}
                </Typography>
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  )
}

export default JagotaSplitButton
