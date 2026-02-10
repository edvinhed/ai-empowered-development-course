# Theme API Specification: Dark Mode Interface Contract

**Feature**: Dark Mode Toggle with Persistent Preference
**Date**: 2026-02-10
**Contract Type**: Client-side API (localStorage + DOM manipulation)

## Overview

The Theme API is a client-side interface for managing user theme preferences. It provides functions to:
1. Initialize theme on page load (restore saved preference or detect system default)
2. Toggle between light and dark modes
3. Query current theme state
4. Listen for theme changes

---

## Data Contracts

### localStorage Key-Value

```
Key: "theme"
Values: "light" | "dark"
Scope: Per-browser, per-origin
Persistence: Across browser sessions
```

**Example**:
```javascript
localStorage.getItem("theme")   // Returns: "light" or "dark" or null
localStorage.setItem("theme", "dark")
localStorage.removeItem("theme")  // Clears preference
```

---

### DOM Class Indicator

The root element (`<html>` or `<body>`) carries a class indicating current theme:

```html
<!-- Light mode (class not present) -->
<html>

<!-- Dark mode -->
<html class="dark-mode">
```

**Contract**:
- Presence of `.dark-mode` class = theme is "dark"
- Absence of `.dark-mode` class = theme is "light"

---

### CSS Custom Properties

CSS variables define colors for both themes:

```css
/* Available in both light and dark modes */
--color-bg
--color-text
--color-border
--color-btn-bg
--color-btn-text
--color-header-bg
--color-input-bg
--color-input-border
```

**Contract**: All UI elements use these variables, never hardcoded colors.

---

## Function Contracts

### Initialize Theme

**Purpose**: Load and apply theme on page load

**Pseudocode**:
```javascript
function initTheme() {
  // 1. Try to load saved preference from localStorage
  const savedTheme = localStorage.getItem("theme")

  // 2. If found and valid, use it
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme)
    return
  }

  // 3. Otherwise, check system preference
  const systemPreference = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"

  // 4. Apply system preference (or "light" if unavailable)
  applyTheme(systemPreference)
}
```

**Called**: On page load (before render)
**Side Effects**: Modifies DOM class, triggers CSS variable update
**Error Handling**: If localStorage unavailable, continue with system preference

---

### Apply Theme

**Purpose**: Set theme and update DOM

**Pseudocode**:
```javascript
function applyTheme(theme) {
  // Validate input
  if (theme !== "light" && theme !== "dark") {
    console.warn("Invalid theme:", theme)
    return
  }

  // Get root element
  const root = document.documentElement  // <html>

  // Apply class
  if (theme === "dark") {
    root.classList.add("dark-mode")
  } else {
    root.classList.remove("dark-mode")
  }

  // Persist to localStorage (gracefully fail if unavailable)
  try {
    localStorage.setItem("theme", theme)
  } catch (error) {
    console.warn("Could not save theme to localStorage:", error)
  }
}
```

**Called**: On page load, when toggle button clicked
**Parameters**: `theme` ("light" or "dark")
**Side Effects**: Modifies DOM, updates localStorage
**Return**: void

---

### Toggle Theme

**Purpose**: Switch between light and dark modes

**Pseudocode**:
```javascript
function toggleTheme() {
  // Get current theme from DOM
  const root = document.documentElement
  const isCurrentlyDark = root.classList.contains("dark-mode")

  // Determine new theme
  const newTheme = isCurrentlyDark ? "light" : "dark"

  // Apply it
  applyTheme(newTheme)

  // Update toggle button appearance
  updateToggleButton(newTheme)
}
```

**Called**: On toggle button click
**Side Effects**: Changes DOM class, updates localStorage, updates button appearance
**Return**: void

---

### Get Current Theme

**Purpose**: Query current theme state

**Pseudocode**:
```javascript
function getCurrentTheme() {
  const root = document.documentElement
  return root.classList.contains("dark-mode") ? "dark" : "light"
}
```

**Called**: Whenever code needs to know current theme
**Return**: "light" or "dark"
**Side Effects**: None

---

## Event Contracts

### Toggle Button Click

**Element**: `<button id="themeToggle">`

**Behavior**:
1. User clicks button
2. Event listener calls `toggleTheme()`
3. Theme changes
4. Button appearance updates

**Acceptance**: Click must trigger theme change with no lag

---

### Page Load

**Behavior**:
1. Page begins loading
2. `initTheme()` called synchronously (before visible render)
3. Theme applied to DOM
4. Page renders with correct theme

**Acceptance**: Theme visible immediately; no flash of wrong color

---

### Browser Reopen

**Behavior**:
1. localStorage contains user's previous preference
2. `initTheme()` called on page load
3. Saved preference restored
4. No user action required

**Acceptance**: Theme persists across sessions

---

## Storage Error Handling

### Scenario: localStorage Unavailable

**Conditions**: Private mode, storage quota exceeded, or API disabled

**Behavior**:
- `applyTheme()` catches error on `localStorage.setItem()`
- Theme change still happens in DOM (temporary)
- No persistence; system preference used on next page load
- No error displayed to user

**Acceptance**: Graceful degradation; feature still works in UI

---

### Scenario: Corrupted localStorage Data

**Conditions**: Invalid value in "theme" key

**Behavior**:
- `initTheme()` detects invalid value
- Falls back to system preference
- Invalid data ignored (not used)

**Acceptance**: System preference applied automatically

---

## No Implementation Details

This contract specifies *what* the API does, not *how* it's coded:
- ✅ Defines observable behavior (DOM changes, storage operations)
- ✅ Specifies inputs, outputs, and side effects
- ✅ Describes error handling at system level
- ❌ Does NOT specify JavaScript syntax, variable names, or function structure
- ❌ Does NOT mandate specific libraries or frameworks
