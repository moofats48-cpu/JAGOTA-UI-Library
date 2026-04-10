/**
 * JagotaTabs
 *
 * M3 Tabs — primary tabs with Jagota brand indicator.
 * Wraps MUI Tabs + Tab with Jagota design tokens.
 *
 * ─── Variants ────────────────────────────────────────────────────────────────
 *   primary   (default) → underline indicator on surfaceContainerLow
 *   secondary           → pill indicator on surfaceContainerLowest
 *
 * @example
 * const [tab, setTab] = useState(0)
 *
 * <JagotaTabs value={tab} onChange={(_, v) => setTab(v)}>
 *   <JagotaTab label="Overview" />
 *   <JagotaTab label="Analytics" />
 *   <JagotaTab label="Reports"  />
 * </JagotaTabs>
 *
 * // With icons
 * <JagotaTabs value={tab} onChange={(_, v) => setTab(v)}>
 *   <JagotaTab label="Dashboard" icon={<DashboardIcon />} iconPosition="start" />
 *   <JagotaTab label="Settings"  icon={<SettingsIcon />}  iconPosition="start" />
 * </JagotaTabs>
 *
 * // Tab panel content
 * {tab === 0 && <TabPanel>Overview content</TabPanel>}
 * {tab === 1 && <TabPanel>Analytics content</TabPanel>}
 */

import React             from 'react'
import MuiTabs, { type TabsProps as MuiTabsProps } from '@mui/material/Tabs'
import MuiTab,  { type TabProps  as MuiTabProps  } from '@mui/material/Tab'
import Box               from '@mui/material/Box'
import { useTheme }      from '@mui/material/styles'
import { cornerRadius }  from '../../foundation/tokens/shape'
import { fontFamily, fontWeight, typeScale } from '../../foundation/tokens/typography'

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

export type JagotaTabsVariant = 'primary' | 'secondary'

export interface JagotaTabsProps extends Omit<MuiTabsProps, 'variant'> {
  /** primary = underline (default), secondary = pill */
  variant?: JagotaTabsVariant
}

export type JagotaTabProps = MuiTabProps

// ─────────────────────────────────────────────────────────────────────────────
// JagotaTab — single tab item
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaTab({ sx, ...props }: JagotaTabProps) {
  const theme = useTheme()
  const p     = theme.palette as any

  return (
    <MuiTab
      sx={[
        {
          textTransform:  'none',
          fontFamily:     fontFamily.plain,
          fontSize:       `${typeScale.titleSmall.fontSize}px`,
          fontWeight:     fontWeight.medium,
          letterSpacing:  `${typeScale.titleSmall.letterSpacing}px`,
          lineHeight:     `${typeScale.titleSmall.lineHeight}px`,
          color:          p.onSurfaceVariant ?? '#434657',
          minHeight:      48,
          padding:        '12px 16px',
          borderRadius:   0,
          transition:     'color 150ms',
          '&.Mui-selected': {
            color: p.primary ?? theme.palette.primary.main,
            fontWeight: fontWeight.semiBold ?? fontWeight.medium,
          },
          '&:hover': {
            backgroundColor: `${p.primary ?? '#0743FF'}0A`,
          },
          '&.Mui-disabled': {
            opacity: 0.38,
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// JagotaTabs — container
// ─────────────────────────────────────────────────────────────────────────────

export function JagotaTabs({
  variant = 'primary',
  sx,
  children,
  ...props
}: JagotaTabsProps) {
  const theme = useTheme()
  const p     = theme.palette as any

  const primary    = p.primary          ?? theme.palette.primary.main
  const borderClr  = p.outlineVariant   ?? '#C4C5DA'
  const tabsBg     = variant === 'primary'
    ? (p.surfaceContainerLow ?? '#F4F2FF')
    : (p.surfaceContainerLowest ?? '#FFFFFF')

  return (
    <MuiTabs
      sx={[
        {
          backgroundColor:  tabsBg,
          borderBottom:     variant === 'primary' ? `1px solid ${borderClr}` : 'none',
          borderRadius:     variant === 'secondary' ? `${cornerRadius.full}px` : 0,
          minHeight:        48,
          padding:          variant === 'secondary' ? '4px' : 0,

          // Indicator
          '& .MuiTabs-indicator': {
            backgroundColor: primary,
            height:          variant === 'primary' ? 3 : '100%',
            borderRadius:    variant === 'primary'
              ? `${cornerRadius.extraSmall}px ${cornerRadius.extraSmall}px 0 0`
              : `${cornerRadius.full}px`,
            zIndex: variant === 'secondary' ? 0 : 1,
          },

          // Secondary variant: selected tab sits on pill
          ...(variant === 'secondary' && {
            '& .Mui-selected': {
              color:  `${p.onPrimary ?? '#FFFFFF'} !important`,
              zIndex: 1,
            },
          }),

          '& .MuiTabs-scrollButtons': {
            color: p.onSurfaceVariant ?? '#434657',
          },
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...props}
    >
      {children}
    </MuiTabs>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// TabPanel — convenience wrapper for tab content
// ─────────────────────────────────────────────────────────────────────────────

export interface TabPanelProps {
  children:  React.ReactNode
  value:     number
  index:     number
  sx?:       React.ComponentProps<typeof Box>['sx']
}

export function TabPanel({ children, value, index, sx }: TabPanelProps) {
  return (
    <Box
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      sx={[
        { pt: 2 },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {value === index && children}
    </Box>
  )
}

export default JagotaTabs
