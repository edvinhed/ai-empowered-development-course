# Research & Technical Decisions: Dark Mode Toggle

**Feature**: Dark Mode Toggle with Persistent Preference
**Date**: 2026-02-10
**Status**: Research Complete

## Research Areas

### 1. Theme Persistence Strategy

**Decision**: Browser localStorage with fallback to system preference

**Rationale**:
- localStorage is widely supported in modern browsers (IE8+)
- No server-side persistence required (aligns with educational, single-page app nature)
- Simple key-value interface ("theme": "light" or "dark")
- Graceful degradation: system preference if localStorage unavailable
- Educationally valuable: teaches client-side state management pattern

**Alternatives Considered**:
- IndexedDB: Overkill for simple string value; higher complexity
- Server-side cookies: Requires backend; not needed for this feature
- Session storage only: Lost on browser close; violates persistent preference requirement
- CSS-only theming without persistence: Doesn't meet Requirement FR-004

**Chosen Implementation**: localStorage with key "theme"

---

### 2. Theme Color Scheme Approach

**Decision**: CSS Custom Properties (CSS Variables) for dynamic theming

**Rationale**:
- Native CSS feature (no dependencies required)
- Allows runtime theme switching without DOM manipulation
- Performant: no repaints on theme change if variables set on root element
- Educationally valuable: demonstrates modern CSS capabilities
- Widely supported in target browsers (ES6+ requirement includes CSS variables support)

**Alternatives Considered**:
- Class-based theming (.dark-mode class): Works but less elegant; requires stylesheet swapping or specificity battles
- Inline style manipulation: Directly setting colors on elements; verbose and error-prone
- SCSS/Less preprocessor: Adds build complexity; unnecessary for simple two-color scheme
- CSS-in-JS framework: Introduces dependency; overkill for static palette

**Chosen Implementation**: Root-level CSS custom properties with class-based switching for robustness

---

### 3. System Preference Detection

**Decision**: `prefers-color-scheme` media query with JavaScript detection

**Rationale**:
- Official W3C standard for system color scheme detection
- CSS media query (.prefers-color-scheme: dark) useful as fallback
- JavaScript `window.matchMedia('(prefers-color-scheme: dark)').matches` for programmatic access
- Respects user's OS/browser accessibility settings
- Required by Success Criterion SC-005

**Alternatives Considered**:
- Local Time detection: Unreliable and invasive
- Geolocation-based theme: Not applicable to this feature
- User profile settings: No user database in scope
- Hard-coded default: Ignores user's system preferences (violates accessibility)

**Chosen Implementation**: Detect on page load, apply if no saved preference exists, allow user preference to override

---

### 4. Toggle Button Implementation

**Decision**: Simple checkbox/button element in header with accessible styling

**Rationale**:
- Semantic HTML (`<button>` element)
- Accessible to keyboard and screen readers
- Clear visual indicator of current state
- Easy to style in both themes
- Aligns with WCAG requirements

**Implementation Pattern**:
- HTML: `<button id="themeToggle" aria-label="Toggle dark mode">🌙</button>`
- JS event listener: click → toggle preference → save to localStorage → apply theme
- CSS: Visible and readable in both light and dark modes

---

### 5. Edge Case: Private/Incognito Mode

**Decision**: Graceful degradation with system preference or light mode default

**Rationale**:
- localStorage is unavailable or ephemeral in private mode
- System preference detected if available
- Light mode as final fallback (conservative default)
- No error messages or disruption to user

**Implementation**: Wrap localStorage calls in try-catch; detect unavailability and use fallback

---

### 6. Browser Compatibility

**Decision**: Target modern browsers with ES6+, CSS variables, and localStorage support

**Target Support**:
- Chrome/Edge 49+
- Firefox 31+
- Safari 9.1+
- IE: Not supported (aligns with Vite and ES6+ requirement)

**Rationale**:
- Vite builds to ES2015+ by default
- CSS custom properties widely available in target browsers
- localStorage standard (not cutting-edge)
- Educational project prioritizes modern patterns over legacy support

---

## Technical Specifications

### localStorage Structure
```javascript
localStorage.setItem("theme", "dark");  // or "light"
```

### CSS Custom Properties
```css
:root {
  --color-bg: #ffffff;
  --color-text: #000000;
  --color-border: #cccccc;
  --color-btn-bg: #f0f0f0;
  --color-btn-text: #000000;
}

:root.dark-mode {
  --color-bg: #1a1a1a;
  --color-text: #ffffff;
  --color-border: #444444;
  --color-btn-bg: #333333;
  --color-btn-text: #ffffff;
}
```

### Media Query Fallback
```css
@media (prefers-color-scheme: dark) {
  :root:not(.light-mode) {
    /* Dark theme CSS */
  }
}
```

---

## No Unresolved Clarifications

All technical decisions are clear and documented. No "[NEEDS CLARIFICATION]" items remain.
