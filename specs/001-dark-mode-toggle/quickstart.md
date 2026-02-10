# Quickstart: Dark Mode Toggle Integration

**Feature**: Dark Mode Toggle with Persistent Preference
**Date**: 2026-02-10
**For**: Developers implementing the theme feature

---

## Overview

This guide walks through integrating dark mode into the todo application. The feature adds a toggle button to switch between light and dark themes, with persistence across browser sessions.

---

## What You'll Implement

**Three independent user stories** (can be done in any order, but P1 stories should complete first):

1. **Enable Dark Mode (P1)** – Toggle switches UI to dark colors immediately
2. **Persistent User Preference (P1)** – Preference saved in localStorage, restored on page reload
3. **System Preference Detection (P2)** – New users default to their OS's theme preference

---

## Architecture Overview

The implementation touches three files:

### 1. `index.html` – Add Toggle Button
```html
<button id="themeToggle" aria-label="Toggle dark mode">
  <!-- Icon or text indicating current theme -->
</button>
```
**Location**: Header (right side)
**Size**: Single button, minimal markup

### 2. `main.js` – Add Theme Logic
```javascript
function initTheme() { /* Load and apply theme on page load */ }
function applyTheme(theme) { /* Set theme class and save to localStorage */ }
function toggleTheme() { /* Switch between light and dark */ }
```
**Size**: ~80-100 lines of vanilla JavaScript
**Dependencies**: None (native APIs only)

### 3. `styles.css` – Add Color Palette
```css
:root {
  --color-bg: #ffffff;
  --color-text: #000000;
  /* ... other color variables ... */
}

:root.dark-mode {
  --color-bg: #1a1a1a;
  --color-text: #ffffff;
  /* ... other color variables ... */
}

/* Update all color references to use variables */
body { background-color: var(--color-bg); color: var(--color-text); }
```
**Size**: Add ~50 lines for color definitions + refactor existing colors

---

## Step-by-Step Workflow

### Phase 1: Light Mode Toggle (User Story 1)

**Goal**: Click button → UI switches to dark colors

1. Add button to `index.html` header
2. Create `applyTheme(theme)` in `main.js` that adds/removes `.dark-mode` class
3. Define CSS custom properties for light and dark modes
4. Create click listener that calls `toggleTheme()`
5. Update all color references in `styles.css` to use variables
6. Test: Click toggle → Colors change → Click again → Colors revert

**Acceptance**: UI theme changes immediately when button clicked, all elements visible in both modes

---

### Phase 2: Persistent Preference (User Story 2)

**Goal**: Preference remembered across page refreshes and browser sessions

1. Modify `applyTheme(theme)` to call `localStorage.setItem("theme", theme)`
2. Create `initTheme()` to load `localStorage.getItem("theme")` on page load
3. Call `initTheme()` at the very top of `main.js` (before other initialization)
4. Test:
   - Toggle to dark → Refresh page → Should stay dark
   - Toggle to light → Close browser → Reopen → Should be light
   - Delete localStorage manually → Refresh → Should default to light (or system preference)

**Acceptance**: Theme persists across at least 100% of page refreshes; survives browser close/reopen

---

### Phase 3: System Preference Detection (User Story 3)

**Goal**: New users see theme matching their OS setting

1. Modify `initTheme()` to check `window.matchMedia("(prefers-color-scheme: dark)").matches` if no saved preference
2. Apply system preference as default
3. Test:
   - Browser set to dark mode (OS level) → Load app with no localStorage → Should be dark
   - Browser set to light mode → Load app with no localStorage → Should be light
   - Toggle to different theme → Should override system preference
   - Change OS theme → User's toggle preference should take precedence

**Acceptance**: System preference detected for 100% of first-time visitors; user preference always takes precedence

---

## Testing Checklist

### Functional Tests

- [ ] Button visible and clickable on page load
- [ ] Click toggle: light → dark transition is immediate
- [ ] Click toggle again: dark → light transition is immediate
- [ ] All text elements readable in both modes (check contrast)
- [ ] All buttons and inputs visible and functional in both modes
- [ ] Toggle button appearance updates to indicate current theme

### Persistence Tests

- [ ] After toggling, refresh page → Theme persists
- [ ] After toggling, close and reopen browser → Theme persists
- [ ] Open same page in different browser tab → Same preference appears in both
- [ ] Clear localStorage manually → Page resets to system preference (or light)

### System Preference Tests

- [ ] Browser dark mode → New visitor sees dark theme
- [ ] Browser light mode → New visitor sees light theme
- [ ] Toggle to opposite theme → User preference overrides system
- [ ] Change OS theme setting → User preference still takes precedence

### Browser Compatibility

- [ ] Chrome/Edge 49+
- [ ] Firefox 31+
- [ ] Safari 9.1+
- [ ] Mobile Safari (iOS 9.1+)
- [ ] Mobile Chrome (Android)

### Accessibility

- [ ] Button keyboard accessible (Tab, Enter/Space)
- [ ] Button has proper `aria-label`
- [ ] All text meets WCAG 4.5:1 contrast ratio
- [ ] Works with screen readers

### Edge Cases

- [ ] Private/incognito mode → Graceful degradation (theme changes UI but doesn't persist)
- [ ] localStorage full → Graceful degradation (theme toggles but doesn't save)
- [ ] Old browser without CSS variables → Graceful degradation (no theme, but app works)

---

## Key Decisions

### Why CSS Variables?
- No dependencies required
- Performant (variables set once at root, used throughout)
- Demonstrates modern CSS pattern (educational value)

### Why localStorage (not server)?
- No backend required
- Simple per-browser persistence
- Aligns with single-page app architecture

### Why Not a Testing Framework?
- Feature is simple enough for manual browser testing
- Linting (ESLint/Stylelint) validates code quality
- Visual inspection confirms UI behavior
- Aligns with project's vanilla JS approach

---

## Expected Deliverables

After completing all three user stories:

1. **Modified files**:
   - `index.html` – Toggle button added to header
   - `main.js` – Theme management functions (initTheme, applyTheme, toggleTheme)
   - `styles.css` – CSS variables for colors, refactored to use variables

2. **Code Quality**:
   - ✅ Passes ESLint (JavaScript linting)
   - ✅ Passes Stylelint (CSS linting)
   - ✅ Comments explain *why*, not *what*
   - ✅ No new dependencies

3. **Validation**:
   - ✅ All acceptance scenarios pass
   - ✅ All edge cases handled gracefully
   - ✅ Meets all success criteria (SC-001 through SC-007)

---

## Troubleshooting

### Theme doesn't persist across page refresh
- **Check**: Is `initTheme()` being called on page load?
- **Check**: Is `applyTheme()` calling `localStorage.setItem()`?
- **Check**: Is localStorage available (not in private mode)?

### Colors don't update when toggle clicked
- **Check**: Is `toggleTheme()` calling `applyTheme()`?
- **Check**: Is `.dark-mode` class being added/removed to root element?
- **Check**: Are CSS selectors using `var(--color-*)`?

### System preference not detected
- **Check**: Is `window.matchMedia()` being called?
- **Check**: Is system preference only applied when localStorage is empty?
- **Check**: Browser supports `prefers-color-scheme` (most modern browsers do)

### Button not visible in dark mode
- **Check**: Button color using CSS variable (not hardcoded)?
- **Check**: Contrast ratio ≥ 4.5:1?
- **Check**: Button text/icon visible in both modes?

---

## Learning Outcomes

This feature teaches developers:

1. **CSS Custom Properties** – Dynamic theming without framework overhead
2. **localStorage API** – Client-side data persistence across sessions
3. **Media Queries** – Detecting browser/OS preferences (`prefers-color-scheme`)
4. **Event Handling** – Click listeners and DOM manipulation
5. **Graceful Degradation** – Handling missing APIs (private mode, no localStorage)
6. **WCAG Accessibility** – Contrast ratios, aria labels, keyboard navigation
7. **Vanilla JavaScript** – No framework dependencies required

---

## Next Steps

1. **Implement** the three user stories in order (P1 first)
2. **Test** against the checklist above
3. **Run linting**: `npm run lint`
4. **Get review**: Verify code quality, test coverage, documentation
5. **Deploy**: Merge to main when all checks pass

---

## References

- [MDN: CSS Custom Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/--*)
- [MDN: localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [MDN: prefers-color-scheme Media Query](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-color-scheme)
- [WCAG: Color Contrast](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Vite Documentation](https://vitejs.dev/)
