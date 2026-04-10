/**
 * JagotaCheckbox
 *
 * M3-aligned Checkbox — wraps MUI Checkbox with Jagota brand colors.
 * Supports standalone use or wrapped in a FormControlLabel.
 *
 * ─── States ──────────────────────────────────────────────────────────────────
 *   unchecked   → outline border, transparent fill
 *   checked     → primary fill, white check
 *   indeterminate → primary fill, dash
 *   disabled    → 38% opacity
 *   error       → error color scheme
 *
 * @example
 * // Standalone
 * <JagotaCheckbox checked={checked} onChange={e => setChecked(e.target.checked)} />
 *
 * // With label
 * <JagotaCheckbox label="Remember me" checked={val} onChange={e => setVal(e.target.checked)} />
 *
 * // Indeterminate (partial selection)
 * <JagotaCheckbox indeterminate label="Select all" />
 *
 * // Error state
 * <JagotaCheckbox error label="Accept terms" helperText="Required" />
 */

import React             from 'react'
import MuiCheckbox, { type CheckboxProps as MuiCheckboxProps } from '@mui/material/Checkbox'
import FormControlLabel  from '@mui/material/FormControlLabel'
import FormHelperText    from '@mui/material/FormHelperText'
import Box               from '@mui/material/Box'
import { useTheme }      from '@mui/material/styles'
import { fontFamily, fontWeight, typeScale } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export interface JagotaCheckboxProps
  extends Omit<MuiCheckboxProps, 'color'> {
  /** Display label beside the checkbox */
  label?:      string
  /** Helper / error text below the label */
  helperText?: string
  /** Triggers error color scheme */
  error?:      boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaCheckbox({
  label,
  helperText,
  error     = false,
  disabled,
  sx,
  ...props
}: JagotaCheckboxProps) {
  const theme = useTheme()
  const p     = theme.palette as any

  const primaryColor  = p.primary            ?? theme.palette.primary.main   // #0743FF
  const errorColor    = theme.palette.error.main                              // #BA1A1A
  const borderColor   = p.outline            ?? '#747689'
  const onSVColor     = p.onSurfaceVariant   ?? '#434657'
  const activeColor   = error ? errorColor : primaryColor

  const checkbox = (
    <MuiCheckbox
      disabled={disabled}
      sx={[
        {
          padding: '9px',
          color: error ? errorColor : borderColor,
          borderRadius: '6px',
          '&:hover': {
            backgroundColor: error
              ? `${errorColor}14`
              : `${primaryColor}14`,
          },
          '&.Mui-checked, &.MuiCheckbox-indeterminate': {
            color: activeColor,
          },
          '&.Mui-disabled': {
            opacity: 0.38,
          },
          // Custom checked icon colour is handled by MUI's color token above
          '& .MuiSvgIcon-root': {
            fontSize: '22px',
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )

  if (!label) return checkbox

  return (
    <Box sx={{ display: 'inline-flex', flexDirection: 'column' }}>
      <FormControlLabel
        control={checkbox}
        label={label}
        disabled={disabled}
        sx={{
          margin: 0,
          '& .MuiFormControlLabel-label': {
            fontFamily: fontFamily.plain,
            fontSize: `${typeScale.bodyLarge.fontSize}px`,
            lineHeight: `${typeScale.bodyLarge.lineHeight}px`,
            fontWeight: fontWeight.regular,
            color: error
              ? errorColor
              : disabled
                ? `${onSVColor}61`
                : p.onSurface ?? '#191B25',
          },
        }}
      />
      {helperText && (
        <FormHelperText
          error={error}
          sx={{
            margin: '2px 0 0 34px',
            fontFamily: fontFamily.plain,
            fontSize: `${typeScale.bodySmall.fontSize}px`,
            color: error ? errorColor : onSVColor,
          }}
        >
          {helperText}
        </FormHelperText>
      )}
    </Box>
  )
}

export default JagotaCheckbox
