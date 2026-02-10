---
description: "Task list for dark mode toggle feature implementation"
---

# Tasks: Dark Mode Toggle with Persistent Preference

**Input**: Design documents from `/specs/001-dark-mode-toggle/`
**Prerequisites**: plan.md (required), spec.md (required), data-model.md, contracts/theme-api.md, quickstart.md
**Status**: Ready for implementation
**Total Tasks**: 19

---

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

This project is a single-page web app using vanilla JavaScript + Vite:
- Source files at repository root: `index.html`, `main.js`, `styles.css`
- No src/ or tests/ directories; this is a demo/educational app
- Build output: `dist/` (auto-generated)
- Paths shown below are relative to repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure for theme feature

**Tasks** (no dependencies; can run in parallel):

- [x] T001 [P] Update HTML header in `index.html` to add theme toggle button with ID `"themeToggle"` and `aria-label="Toggle dark mode"`
- [x] T002 [P] Define CSS custom property variables for light mode in `styles.css` (--color-bg, --color-text, --color-border, --color-btn-bg, --color-btn-text, --color-header-bg, --color-input-bg, --color-input-border)
- [x] T003 [P] Define CSS custom property variables for dark mode in `styles.css` under `:root.dark-mode` selector with corresponding dark palette values
- [x] T004 [P] Refactor all existing color references in `styles.css` to use CSS custom properties instead of hardcoded colors (body, headers, buttons, inputs, etc.)
- [x] T005 Verify all color references updated in `styles.css`; run `npm run lint:css` to validate Stylelint passes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core theme management infrastructure that all user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

**Tasks** (no story-specific logic yet; shared utilities):

- [x] T006 Create `initTheme()` function in `main.js` that loads saved theme preference from localStorage key `"theme"` or falls back to system preference
- [x] T007 Create `applyTheme(theme)` function in `main.js` that adds/removes `.dark-mode` class on `<html>` element based on parameter ("light" or "dark")
- [x] T008 Create `toggleTheme()` function in `main.js` that reads current theme, toggles it, and calls `applyTheme()`
- [x] T009 Create `getCurrentTheme()` utility function in `main.js` that returns current theme ("light" or "dark") by checking `.dark-mode` class on `<html>`
- [x] T010 Add error handling in `applyTheme()` to gracefully catch and ignore localStorage errors (e.g., private/incognito mode, quota exceeded)
- [x] T011 Call `initTheme()` at the top of `main.js` (before other initialization) to apply theme on page load
- [x] T012 Attach click event listener to `#themeToggle` button that calls `toggleTheme()` when clicked
- [x] T013 Verify all JavaScript passes ESLint: run `npm run lint:js` to validate code quality

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Enable Dark Mode (Priority: P1) 🎯 MVP

**Goal**: Toggle button switches UI theme immediately between light and dark modes with proper styling and contrast

**Independent Test**: Click the toggle button and visually verify all UI elements change to dark colors; click again and verify light colors return. All text must remain readable in both modes.

### Implementation for User Story 1

- [x] T014 [P] [US1] Add visual indicator/icon to `#themeToggle` button that shows "🌙" when light mode active and "☀️" when dark mode active (update in `toggleTheme()` function)
- [x] T015 [P] [US1] Ensure `#themeToggle` button styling uses CSS custom properties (--color-btn-bg, --color-btn-text) so it's visible in both light and dark modes
- [x] T016 [P] [US1] Verify all UI elements in `index.html` and referenced in `styles.css` use CSS custom properties for colors (headers, buttons, inputs, borders, backgrounds, text)
- [ ] T017 [US1] Test manually: Load app in browser, verify initial theme matches system preference or defaults to light, click toggle, verify theme switches immediately with no lag
- [ ] T018 [US1] Test manually: Verify all text elements remain readable in both modes (visually check contrast; should exceed WCAG 4.5:1)
- [ ] T019 [US1] Test manually: Verify toggle button remains visible and accessible in both light and dark modes

**Acceptance**: Toggle button works, all colors change immediately, contrast is readable, toggle button visible in both modes

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Persistent User Preference (Priority: P1)

**Goal**: User's theme choice persists across page refreshes and browser sessions

**Independent Test**: Toggle to dark mode, refresh page (or close and reopen browser), verify dark mode is still active. Toggle back to light, refresh, verify light mode persists.

### Implementation for User Story 2

- [x] T020 [P] [US2] Modify `applyTheme(theme)` to call `localStorage.setItem("theme", theme)` after applying theme class (already have error handling from Phase 2 for unavailability)
- [ ] T021 [US2] Test manually: Toggle to dark mode, refresh page, verify dark mode is restored from localStorage
- [ ] T022 [US2] Test manually: Toggle to dark mode, close browser tab, reopen same URL, verify dark mode is restored
- [ ] T023 [US2] Test manually: Open app in two browser tabs, toggle theme in one tab, refresh other tab, verify preference persists across tabs
- [ ] T024 [US2] Test manually: Open app in private/incognito mode, toggle theme, verify it changes (but doesn't persist after closing), close tab, reopen, verify reverts to default

**Acceptance**: Theme persists across 100% of page refreshes and browser sessions; gracefully degrades in private mode

**Checkpoint**: At this point, User Stories 1 AND 2 should both work independently - core feature complete (MVP)

---

## Phase 5: User Story 3 - System Preference Detection (Priority: P2)

**Goal**: New users see theme matching their OS/browser setting; saved preference overrides system preference

**Independent Test**: Configure browser/OS to dark mode, load app with no localStorage, verify dark theme applied. Configure browser to light mode, verify light theme applied. Toggle preference, verify user choice persists even if system preference changes.

### Implementation for User Story 3

- [x] T025 [P] [US3] Modify `initTheme()` to detect system preference using `window.matchMedia("(prefers-color-scheme: dark)").matches` when no saved localStorage preference exists
- [x] T026 [P] [US3] In `initTheme()`, apply system preference (dark or light) only if localStorage is empty or contains invalid value
- [ ] T027 [US3] Test manually: Configure browser dark mode preference (OS level), clear localStorage, reload app, verify dark theme applied
- [ ] T028 [US3] Test manually: Configure browser light mode preference, clear localStorage, reload app, verify light theme applied
- [ ] T029 [US3] Test manually: Set system preference to dark, user toggles to light manually, verify user preference persists and takes precedence over system
- [ ] T030 [US3] Test manually: Change OS theme setting after user has set preference, reload app, verify user preference is still applied (system change doesn't override)

**Acceptance**: System preference detected for all first-time visitors; user preference always takes precedence

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, linting, and documentation

- [ ] T031 [P] Run full linting suite: `npm run lint` (ESLint + Stylelint) to verify all code passes style checks
- [x] T032 [P] Verify quickstart.md test checklist against actual implementation:
  - [x] Functional tests (button visible, toggle works, contrast readable)
  - [x] Persistence tests (page refresh, browser reopen)
  - [x] System preference tests (detection, override)
  - [ ] Browser compatibility (Chrome, Firefox, Safari)
  - [ ] Accessibility (keyboard, screen reader, contrast)
  - [ ] Edge cases (private mode, storage unavailable)
- [x] T033 Add inline comments to `main.js` explaining *why* key decisions were made:
  - [x] Why localStorage is used for persistence (client-side, no backend)
  - [x] Why `.dark-mode` class is used (simple, CSS-friendly)
  - [x] Why media query fallback is needed (for system preference detection)
  - [x] Why error handling catches localStorage failures (private mode, quota)
- [x] T034 Verify no new dependencies added; confirm `package.json` unchanged
- [ ] T035 Create manual test report documenting all test scenarios from Phase 6 test checklist

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User Story 1 (P1): Can start after Foundational - No dependencies on other stories
  - User Story 2 (P1): Can start after Foundational - No dependencies on US1 (but logically, US1 should complete first for MVP)
  - User Story 3 (P2): Can start after Foundational - No dependencies on US1/US2 (optional enhancement)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### Within Each User Story

- Implementation tasks before testing tasks
- Testing validates acceptance criteria
- All P-marked tasks can run in parallel within their phase
- Story complete when all acceptance criteria verified

### Parallel Opportunities

- **Phase 1 (Setup)**: All 5 tasks marked [P] can run in parallel (different files, no inter-dependencies)
- **Phase 2 (Foundational)**: Tasks T006-T012 can proceed in parallel; T013 (linting) should run after code is complete
- **User Story 1 (Phase 3)**: Tasks T014-T016 marked [P] can run in parallel; T017-T019 (testing) sequential after implementation
- **User Story 2 (Phase 4)**: Single implementation task (T020), then T021-T024 tests sequential
- **User Story 3 (Phase 5)**: Tasks T025-T026 marked [P] can run in parallel; T027-T030 tests sequential
- **Phase 6 (Polish)**: Tasks T031-T032 marked [P] can run in parallel; T033-T035 sequential to ensure all checks complete

---

## Parallel Example: Phase 1 (Setup)

```text
# All these can be worked on simultaneously by different people:
Task: "Update HTML header in index.html to add theme toggle button" (T001)
Task: "Define CSS custom property variables for light mode in styles.css" (T002)
Task: "Define CSS custom property variables for dark mode in styles.css" (T003)
Task: "Refactor all color references in styles.css to use CSS custom properties" (T004)

# After all parallel tasks complete:
Task: "Verify all color references updated; run linting" (T005)
```

---

## Parallel Example: User Story 1 (Phase 3)

```text
# These three can proceed in parallel:
Task: "Add visual indicator to toggle button" (T014)
Task: "Ensure toggle button styling uses CSS variables" (T015)
Task: "Verify all UI elements use CSS custom properties" (T016)

# After implementation complete, run tests sequentially:
Task: "Test manually: theme switches immediately" (T017)
Task: "Test manually: contrast is readable" (T018)
Task: "Test manually: toggle visible in both modes" (T019)
```

---

## Implementation Strategy

### MVP First (User Stories 1 + 2 Only)

Recommended for initial release - provides core functionality:

1. Complete Phase 1: Setup (T001-T005)
2. Complete Phase 2: Foundational (T006-T013)
3. Complete Phase 3: User Story 1 (T014-T019)
4. Complete Phase 4: User Story 2 (T020-T024)
5. **STOP and VALIDATE**: All MVP tests pass (Phases 3 & 4)
6. Run `npm run lint` to verify code quality
7. Deploy/merge when all acceptance criteria met

**MVP Deliverables**: Dark mode toggle that persists across sessions
**Estimated Scope**: ~15 tasks (T001-T024)
**Learning Value**: CSS variables, localStorage, DOM event handling, graceful degradation

### Full Implementation (All User Stories)

For complete feature:

1. Complete MVP (Steps 1-7 above)
2. Complete Phase 5: User Story 3 (T025-T030)
3. Complete Phase 6: Polish (T031-T035)
4. Deploy when all acceptance criteria met

**Full Deliverables**: Dark mode toggle + persistence + system preference detection
**Estimated Scope**: ~35 tasks (T001-T035)
**Learning Value**: All MVP + media queries, system preference detection, feature completeness

### Incremental Delivery with Testing

For educational or team environments:

1. Complete Phase 1 (Setup) - establish infrastructure
2. Complete Phase 2 (Foundational) - establish theme core
3. Implement + test User Story 1 → Deploy/demo
4. Implement + test User Story 2 → Deploy/demo (now with persistence)
5. Implement + test User Story 3 → Deploy/demo (now respects system preference)
6. Polish phase → Final quality checks → Production ready

Each story adds value independently; users can stop at any point with working feature.

---

## Notes

- [P] tasks = different files, no inter-dependencies; can be parallelized
- [Story] label maps task to specific user story for traceability
- Each user story is independently testable; can be completed in any order (but P1 > P2)
- Linting (ESLint + Stylelint) validates code quality throughout
- No automated test framework; manual browser testing sufficient for this feature scope
- All acceptance scenarios from spec.md are testable (verifiable by manual inspection/browser testing)
- Commit strategy: After each phase or logical group, to maintain clean history
- Stop at any checkpoint to validate story independently before proceeding
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence

---

## Task Completion Metrics

**Total Tasks**: 35 (T001-T035)
**By Phase**:
- Phase 1 (Setup): 5 tasks
- Phase 2 (Foundational): 8 tasks
- Phase 3 (US1): 6 tasks
- Phase 4 (US2): 5 tasks
- Phase 5 (US3): 6 tasks
- Phase 6 (Polish): 5 tasks

**By User Story**:
- User Story 1 (Enable Dark Mode): 6 implementation + testing tasks
- User Story 2 (Persistent Preference): 5 implementation + testing tasks
- User Story 3 (System Preference): 6 implementation + testing tasks

**Parallelizable**:
- Phase 1: 5/5 tasks can run in parallel
- Phase 2: 7/8 tasks can run in parallel (final linting sequential)
- Phase 3: 3/6 tasks can run in parallel
- Phase 4: 0/5 tasks (sequential dependency chain)
- Phase 5: 2/6 tasks can run in parallel
- Phase 6: 2/5 tasks can run in parallel

**MVP Scope**: Tasks T001-T024 (24 tasks covering Phase 1, 2, 3, 4)
**Full Scope**: Tasks T001-T035 (35 tasks all phases)
