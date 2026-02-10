<!-- Sync Impact Report: Initial Constitution (v1.0.0) -->
<!-- - Version: INITIAL (1.0.0)
<!-- - Principles: 5 core principles established for balanced educational + production quality
<!-- - Ratification Date: 2026-02-10 (First adoption)
<!-- - Template Updates: All dependent templates reviewed and confirmed compatible -->
<!-- -->

# AI Empowered Development Course Constitution

## Core Principles

### I. Code Quality & Clarity
Every module and example must be clear, maintainable, and professionally written. Code serves both as
working software and as teaching material. All code must pass linting checks (ESLint for JS, Stylelint
for CSS). Comments explain *why*, not *what*. Examples prioritize clarity over cleverness.

### II. Test-Driven Learning
Testing is mandatory and visible. Unit tests are written before implementation (TDD). Tests demonstrate
expected behavior and serve as executable documentation. Integration tests validate real workflows.
Test suites must pass before any PR merge. Tests are part of the learning content.

### III. AI-Assisted Development Discipline
This course teaches multi-agent parallel development. All work follows structured spec/plan/tasks workflows.
Features start with clear specifications, move through planning before implementation, and track progress
systematically. AI tooling enhances but does not replace rigorous thinking. Human oversight of all
architectural decisions is required.

### IV. Documentation as Curriculum
Documentation is a first-class deliverable, not an afterthought. Every feature includes: rationale
(why this matters), usage examples, and integration context. README files explain setup and structure.
Inline comments clarify non-obvious logic. Documentation supports learning at multiple skill levels.

### V. Simplicity & Pedagogical Value
Features start simple and build progressively. No unnecessary abstractions or premature optimization.
YAGNI principle (You Aren't Gonna Need It) enforced. Each feature teaches a specific concept or pattern.
Complexity must be justified pedagogically—added only when it demonstrates an important principle.

## Development Standards

**Versioning**: Semantic versioning (MAJOR.MINOR.PATCH). MAJOR bumps for course milestone releases.
MINOR bumps for new module/feature additions. PATCH for bug fixes and clarifications.

**Code Style**: All JavaScript passes ESLint. All CSS passes Stylelint. Naming conventions: descriptive,
clear, following standards in the ecosystem. No single-letter variables outside of standard loop/math contexts.

**Testing Gates**: New features require tests. Bug fixes include regression tests. Coverage target: 70%
minimum for new code. Integration tests validate end-to-end workflows in the todo app demo.

**PR Reviews**: All PRs require review. Reviewers verify: spec completeness, test coverage, code clarity,
documentation quality, and adherence to principles. Discussions are opportunities to clarify learning outcomes.

## Governance

This constitution is the primary guide for development decisions. It supersedes ad-hoc practices.

**Amendment Process**: Constitution amendments require documentation (rationale for change), community
discussion, and approval via commit message referencing this file. Version must be incremented.

**Compliance Verification**: Pre-commit hooks validate linting. CI pipelines verify tests pass. Code
reviews explicitly check principle adherence. Violations block merge until resolved.

**Runtime Guidance**: Day-to-day decisions are guided by templates in `.specify/templates/` (spec,
plan, tasks) and documented in course materials. Constitution defines non-negotiable principles;
templates define workflow.

**Version**: 1.0.0 | **Ratified**: 2026-02-10 | **Last Amended**: 2026-02-10
