# Data Model: Dark Mode Theme Preference

**Feature**: Dark Mode Toggle with Persistent Preference
**Phase**: 1 Design
**Date**: 2026-02-10

## Entities

### Theme Preference

**Type**: Scalar (string)
**Storage**: Browser localStorage
**Key**: `"theme"`
**Valid Values**:
- `"light"` – Light color scheme
- `"dark"` – Dark color scheme

**Description**: User's chosen color scheme preference. Persisted in localStorage and restored on each page load.

**Attributes**:
- **Type**: String (one of: "light", "dark")
- **Default**: System preference if available, otherwise "light"
- **Scope**: Per-browser, per-origin (isolated per domain)
- **Lifetime**: Persistent across browser sessions (until cleared by user)
- **Availability**: Unavailable in private/incognito mode; degrades to system preference

**Validation Rules**:
- MUST be either "light" or "dark" (case-sensitive)
- If corrupted or invalid, reset to system preference or "light"
- No other values permitted

**Example**:
```javascript
// Stored in localStorage as:
localStorage.getItem("theme")  // Returns: "dark" or "light"
```

---

### System Preference

**Type**: Scalar (derived from browser/OS)
**Source**: CSS media query `prefers-color-scheme`
**Values**:
- `"dark"` – User's system is set to dark mode
- `"light"` – User's system is set to light mode

**Description**: Browser-detected user preference from operating system settings. Used as fallback for new visitors who haven't yet set a saved preference.

**Detection Method**:
```javascript
// JavaScript detection:
window.matchMedia('(prefers-color-scheme: dark)').matches  // true if system is dark

// CSS detection:
@media (prefers-color-scheme: dark) {
  /* Dark mode styles */
}
```

**Precedence**: User's saved theme preference (localStorage) overrides system preference.

---

### Toggle Button UI Component

**Type**: HTML Element (button)
**ID**: `"themeToggle"`
**Location**: Page header
**Aria Label**: "Toggle dark mode"

**Description**: Interactive button that toggles between light and dark modes. Visual indicator of current theme state.

**State Representation**:
- Icon/text updates based on current theme
- Example: "🌙" for "Click to enable dark mode" (when in light mode), "☀️" for "Click to return to light mode" (when in dark mode)

**Visibility Requirements**:
- MUST be visible and readable in both light and dark modes
- MUST maintain sufficient contrast (WCAG 4.5:1)
- MUST be accessible via keyboard (Tab, Enter/Space)

---

## State Transitions

```
┌─────────────────────────────────────────────────────────────┐
│                    PAGE LOAD SEQUENCE                        │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Check localStorage for "theme" key                       │
│     ├─ If found ("light" or "dark")                         │
│     │  └─ Apply saved preference → DONE                     │
│     │                                                        │
│     └─ If not found or invalid                              │
│        │                                                     │
│        2. Check system preference (prefers-color-scheme)     │
│           ├─ If dark mode                                   │
│           │  └─ Apply dark mode                             │
│           │                                                 │
│           └─ If light mode (or unavailable)                 │
│              └─ Apply light mode (default)                  │
│                                                              │
│  3. Display toggle button with current theme indicator      │
│                                                              │
│  4. Attach click listener to toggle button                  │
│                                                              │
└─────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────┐
│              USER CLICKS TOGGLE BUTTON                       │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  1. Read current theme from DOM (data attribute or class)    │
│  2. Toggle: "light" ↔ "dark"                                │
│  3. Save new preference to localStorage["theme"]             │
│  4. Apply new theme to DOM (add/remove .dark-mode class)    │
│  5. Update toggle button appearance                          │
│                                                              │
└─────────────────────────────────────────────────────────────┘
        ↓
┌─────────────────────────────────────────────────────────────┐
│            PAGE REFRESH / BROWSER REOPEN                     │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  → Return to Step 1 of PAGE LOAD SEQUENCE                   │
│  → localStorage["theme"] now contains user's preference      │
│  → Theme is restored immediately                            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

---

## Color Palette Definition

### Light Mode (Default)
```css
:root {
  --color-bg: #ffffff;           /* Main background */
  --color-text: #000000;         /* Primary text */
  --color-border: #cccccc;       /* Borders and dividers */
  --color-btn-bg: #f0f0f0;       /* Button backgrounds */
  --color-btn-text: #000000;     /* Button text */
  --color-header-bg: #f5f5f5;    /* Header background */
  --color-input-bg: #ffffff;     /* Input field background */
  --color-input-border: #999999; /* Input field border */
}
```

### Dark Mode
```css
:root.dark-mode {
  --color-bg: #1a1a1a;           /* Main background */
  --color-text: #ffffff;         /* Primary text */
  --color-border: #444444;       /* Borders and dividers */
  --color-btn-bg: #333333;       /* Button backgrounds */
  --color-btn-text: #ffffff;     /* Button text */
  --color-header-bg: #2a2a2a;    /* Header background */
  --color-input-bg: #2a2a2a;     /* Input field background */
  --color-input-border: #555555; /* Input field border */
}
```

**Contrast Verification**:
- Light text on dark background: WCAG AAA compliant (7:1 ratio)
- Dark text on light background: WCAG AAA compliant (10:1 ratio)
- All UI elements maintain ≥ 4.5:1 ratio in both modes

---

## Validation & Error Handling

### localStorage Unavailable
- Scenario: Private/incognito mode, storage quota exceeded, or API disabled
- Handling: Continue without persistence; use system preference as default
- No error thrown; silent graceful degradation

### Invalid Theme Value
- Scenario: localStorage corrupted or contains unexpected value
- Handling: Reset to system preference (or "light" if unavailable)
- Log warning but continue execution

### prefers-color-scheme Unavailable
- Scenario: Older browsers without media query support
- Handling: Default to light mode; user can still toggle
- No error; fallback is automatic

---

## No Implementation Details

This model is technology-agnostic:
- ✅ Describes *what* data is stored, not *how*
- ✅ Defines *states*, not *code*
- ✅ Specifies *requirements*, not *syntax*
- ✅ Uses standard web platform terminology (localStorage, CSS, media queries)
