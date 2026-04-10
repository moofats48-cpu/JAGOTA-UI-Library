# Jagota UI Library — Vibe Coding Prompt Guide

> **For AI assistants (Claude, Cursor, Copilot, etc.)**
> Read this file at the start of every coding session.
> Ask the questions below **before writing any code**.

---

## ⚠️ CRITICAL: Visual Reference File

**Always open `component-preview.html` at the start of every session.**
This file is the **single visual source of truth** for every component's appearance — colors, spacing, shape, hover states, and layout structure.

- If you're unsure how a component should look → check `component-preview.html` first
- Do NOT invent styles from scratch — match what's shown in the preview exactly
- The preview uses the same CSS tokens (`--primary`, `--surface`, etc.) that the React library uses

---

## ⚠️ CRITICAL: No Hardcoded Values

**Never hardcode hex colors, pixel values, or font names directly in component code.**

### ❌ Forbidden patterns:
```tsx
// ❌ Never do this
sx={{ color: '#0743FF' }}
sx={{ backgroundColor: '#FFFFFF' }}
sx={{ borderRadius: '12px' }}
sx={{ fontFamily: '"TikTok Sans", sans-serif' }}
```

### ✅ Always use tokens:
```tsx
// ✅ Always do this — pull from theme palette
const p = theme.palette as any
sx={{ color: p.primary ?? theme.palette.primary.main }}
sx={{ backgroundColor: p.surfaceContainerLowest ?? '#FFFFFF' }}
sx={{ borderRadius: cornerRadius.medium }}  // from tokens/shape
sx={{ fontFamily: fontFamily.plain }}        // from tokens/typography
```

### Token sources (import from `@jagota/ui` or `../foundation/tokens/`):
| What | Token | Value |
|------|-------|-------|
| Brand blue | `theme.palette.primary.main` | `#0743FF` |
| Surface | `p.surface` | `#FBF8FF` |
| Card background | `p.surfaceContainerLowest` | `#FFFFFF` |
| Nav background | `p.surfaceContainerLow` | `#F4F2FF` |
| Body text | `p.onSurface` | `#191B25` |
| Secondary text | `p.onSurfaceVariant` | `#434657` |
| Border | `p.outlineVariant` | `#C4C5DA` |
| Error | `theme.palette.error.main` | `#BA1A1A` |
| Card radius | `cornerRadius.medium` | `12px` |
| Button radius (round) | `cornerRadius.full` | `1000px` |
| Button radius (square) | `cornerRadius.medium` | `12px` |

---

---

## Pre-Session Checklist

Ask the developer these questions before starting. Do not assume defaults without asking.

### 1. Button Shape
> "Button shape for this session: **round** or **square**?"

| Answer | Border-radius | Prop |
|--------|--------------|------|
| round (default) | 1000px — Pill | `shape="round"` |
| square | 12px — Rounded rect | `shape="square"` |

Apply the chosen shape consistently to ALL `<JagotaButton>` instances in this session.

### 2. Target Breakpoint
> "Which breakpoint is the primary target for this feature?"

| Name | Width | Sidebar state |
|------|-------|--------------|
| Mobile | < 768px | Top bar + drawer (no sidebar) |
| Tablet | 768–1279px | Collapsed sidebar 80px |
| Desktop (default) | ≥ 1280px | Expanded sidebar 240px |

> ⚠️ **Always use raw media queries that match the NavigationBar**, not MUI theme breakpoints:
> ```tsx
> const isMobile  = useMediaQuery('(max-width:767px)')
> const isTablet  = useMediaQuery('(min-width:768px) and (max-width:1279px)')
> const isDesktop = useMediaQuery('(min-width:1280px)')
> ```

### 3. Component / Feature Scope
> "What component or feature are we building?"

This determines which existing components to import from the library.

### 4. Color Deviations
> "Are there any one-off colors not in the design system for this feature?"

If yes, use the nearest semantic token instead of a hardcoded hex.
Only use raw hex values for brand assets (logos, illustrations).

---

## Core Design Rules (always apply)

| Rule | Value |
|------|-------|
| Background | `surface` (#FBF8FF) |
| Cards | `surfaceContainerLowest` (#FFFFFF) |
| Shadows | **None** — use surface color tiers for depth |
| UI language | **English** — all labels, placeholders, aria-labels |
| Font | `'TikTok Sans', 'Noto Sans Thai', sans-serif` |
| Icon set | SVG from `src/assets/icon/` |

---

## NavigationBar — Badge Rules

| Context | Bell badge display |
|---------|-------------------|
| Side navbar (desktop, expanded + collapsed) | Number badge — shows count, `>9` displays "9+" |
| Top bar (mobile, `<960px`) | Dot badge only — no number |

---

## Available Components

```
// ── Core ────────────────────────────────────────────────────────────────────
JagotaButton           props: variant (filled|tonal|outlined|text|elevated), shape (round|square), size, loading, startIcon, endIcon
JagotaCard             props: type (elevated|outlined|tonal)
JagotaTextField        (MUI TextField with Jagota theme)
JagotaChip             props: type (assist|filter|input|suggestion), selected
JagotaDialog           (MUI Dialog with Jagota theme)
JagotaSnackbar         props: message, action, severity — use hook: useJagotaSnackbar()
JagotaTopAppBar        props: title, onBack, actions
JagotaNavigationBar    props: items, activeId, moduleName, logo, logoSymbolic, user,
                              notificationCount, collapsed, onNavigate, ...
JagotaAppLayout        props: nav, children, sidebarCollapsed

// ── Extended ────────────────────────────────────────────────────────────────
JagotaSplitButton      props: label, options, onAction, onSelect, variant (filled|tonal|outlined), shape, size
JagotaCarousel         props: gap, showArrows, showDots, autoPlay, slideWidth
JagotaCheckbox         props: label, helperText, error, checked, indeterminate, disabled
JagotaDatePicker       props: label, helperText, error, fullWidth, value, onChange
JagotaTimePicker       props: label, helperText, error, fullWidth, value, onChange
JagotaDateTimePicker   props: label, helperText, error, fullWidth, value, onChange
JagotaLoadingIndicator props: variant (circular|linear), value (0-100), size, overlay, label
JagotaTabs             props: value, onChange, variant (primary|secondary)
JagotaTab              props: label, icon, iconPosition, disabled
TabPanel               props: value, index — wraps tab content
JagotaTooltip          props: title, description, action, variant (plain|rich), placement
```

---

## Standard App Shell

```tsx
import { JagotaAppLayout, JagotaNavigationBar } from '@jagota/ui'

<JagotaAppLayout
  nav={
    <JagotaNavigationBar
      items={navItems}
      activeId={currentPage}
      moduleName="Module Name"
      logo={<img src="/jagota-logo.svg" alt="JAGOTA" />}
      logoSymbolic={<img src="/jagota-logo-symbolic.svg" alt="J" />}
      user={{ name: 'Staff Name', role: 'Category Manager' }}
      notificationCount={3}
      onNavigate={(id) => router.push(`/${id}`)}
    />
  }
>
  {/* Page content here — background is Surface automatically */}
  <YourPageContent />
</JagotaAppLayout>
```

---

## Radius Tokens (for reference)

| Token | Value | Usage |
|-------|-------|-------|
| `--radius-xs` | 4px | Text fields |
| `--radius-sm` | 8px | Chips, collapse button |
| `--radius-md` | 12px | Cards, nav items, **Square buttons** |
| `--radius-lg` | 16px | FAB |
| `--radius-xl` | 28px | Dialogs |
| `--radius-full` | 1000px | **Round buttons**, avatars |

---

*Last updated: April 2026 — Design System v2.0*
