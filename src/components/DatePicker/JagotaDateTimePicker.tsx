/**
 * JagotaDatePicker / JagotaTimePicker / JagotaDateTimePicker
 *
 * Native HTML date/time inputs styled with Jagota Design tokens.
 * No external date library dependency required.
 * Works seamlessly within <JagotaProvider> — inherits theme colors.
 *
 * ─── Components ──────────────────────────────────────────────────────────────
 *   JagotaDatePicker     → <input type="date">
 *   JagotaTimePicker     → <input type="time">
 *   JagotaDateTimePicker → <input type="datetime-local">
 *
 * ─── States ──────────────────────────────────────────────────────────────────
 *   default   → outline border, surface background
 *   focused   → primary border (2px), primary label
 *   error     → error color border + label + helper text
 *   disabled  → 38% opacity, not-allowed cursor
 *
 * @example
 * <JagotaDatePicker label="Start Date" value={date} onChange={e => setDate(e.target.value)} />
 * <JagotaTimePicker label="Meeting Time" />
 * <JagotaDateTimePicker label="Event Date & Time" error helperText="Required" />
 */

import React, { useState } from 'react'
import { useTheme }        from '@mui/material/styles'
import Box                 from '@mui/material/Box'
import Typography          from '@mui/material/Typography'
import { cornerRadius }    from '../../foundation/tokens/shape'
import { fontFamily, fontWeight, typeScale } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// SHARED TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface JagotaDateTimeBaseProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Field label */
  label?:       string
  /** Helper or error text shown below the field */
  helperText?:  string
  /** Triggers error color */
  error?:       boolean
  /** Full width */
  fullWidth?:   boolean
}

export type JagotaDatePickerProps     = JagotaDateTimeBaseProps
export type JagotaTimePickerProps     = JagotaDateTimeBaseProps
export type JagotaDateTimePickerProps = JagotaDateTimeBaseProps

// ─────────────────────────────────────────────────────────────────────────────
// BASE COMPONENT (shared across all three variants)
// ─────────────────────────────────────────────────────────────────────────────

function JagotaDateTimeBase({
  type,
  label,
  helperText,
  error     = false,
  fullWidth = false,
  disabled,
  ...inputProps
}: JagotaDateTimeBaseProps & { type: 'date' | 'time' | 'datetime-local' }) {
  const theme     = useTheme()
  const p         = theme.palette as any
  const [focused, setFocused] = useState(false)

  // Colors from Jagota tokens
  const primaryColor  = p.primary          ?? '#0743FF'
  const errorColor    = theme.palette.error.main
  const outlineColor  = p.outline          ?? '#747689'
  const surfaceBg     = p.surface          ?? '#FBF8FF'
  const onSurface     = p.onSurface        ?? '#191B25'
  const onSVColor     = p.onSurfaceVariant ?? '#434657'

  const activeBorderColor = error ? errorColor : focused ? primaryColor : outlineColor
  const labelColor        = error ? errorColor : focused ? primaryColor : onSVColor
  const borderWidth       = focused ? '2px' : '1.5px'

  return (
    <Box sx={{
      display:  'inline-flex',
      flexDirection: 'column',
      width: fullWidth ? '100%' : 'auto',
      opacity: disabled ? 0.38 : 1,
    }}>
      {/* Label */}
      {label && (
        <Typography
          component="label"
          sx={{
            fontFamily: fontFamily.plain,
            fontSize:   `${typeScale.bodySmall.fontSize}px`,
            fontWeight: fontWeight.medium,
            lineHeight: `${typeScale.bodySmall.lineHeight}px`,
            color:      labelColor,
            mb:         '4px',
            transition: 'color 150ms',
          }}
        >
          {label}
        </Typography>
      )}

      {/* Input wrapper */}
      <Box
        component="input"
        type={type}
        disabled={disabled}
        onFocus={(e: React.FocusEvent<HTMLInputElement>) => {
          setFocused(true)
          inputProps.onFocus?.(e)
        }}
        onBlur={(e: React.FocusEvent<HTMLInputElement>) => {
          setFocused(false)
          inputProps.onBlur?.(e)
        }}
        {...inputProps}
        sx={{
          fontFamily:     fontFamily.plain,
          fontSize:       `${typeScale.bodyLarge.fontSize}px`,
          lineHeight:     `${typeScale.bodyLarge.lineHeight}px`,
          color:          onSurface,
          backgroundColor: surfaceBg,
          border:         `${borderWidth} solid ${activeBorderColor}`,
          borderRadius:   `${cornerRadius.extraSmall}px`,
          padding:        '14px 12px',
          outline:        'none',
          width:          fullWidth ? '100%' : 'auto',
          cursor:         disabled ? 'not-allowed' : 'text',
          transition:     'border-color 150ms, border-width 150ms',
          // Native date/time input chrome customisation
          colorScheme:    theme.palette.mode === 'dark' ? 'dark' : 'light',
          '&::-webkit-calendar-picker-indicator': {
            cursor:  'pointer',
            opacity: 0.6,
            filter:  theme.palette.mode === 'dark' ? 'invert(1)' : 'none',
          },
          '&:focus': {
            outline: 'none',
          },
        }}
      />

      {/* Helper / error text */}
      {helperText && (
        <Typography sx={{
          fontFamily: fontFamily.plain,
          fontSize:   `${typeScale.bodySmall.fontSize}px`,
          color:      error ? errorColor : onSVColor,
          mt:         '4px',
          lineHeight: `${typeScale.bodySmall.lineHeight}px`,
        }}>
          {helperText}
        </Typography>
      )}
    </Box>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// EXPORTED VARIANTS
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaDatePicker(props: JagotaDatePickerProps) {
  return <JagotaDateTimeBase type="date" {...props} />
}

export function JagotaTimePicker(props: JagotaTimePickerProps) {
  return <JagotaDateTimeBase type="time" {...props} />
}

export function JagotaDateTimePicker(props: JagotaDateTimePickerProps) {
  return <JagotaDateTimeBase type="datetime-local" {...props} />
}

export default JagotaDatePicker
