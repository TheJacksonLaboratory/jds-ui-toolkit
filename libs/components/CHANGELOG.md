# Changelog

All notable changes to the @jax-data-science/components library will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

### Changed
- **Breaking**: requires Angular 21 and PrimeNG 21
- **Breaking**: component inputs are signal inputs. Template bindings are unchanged; code that reads an input must call it, e.g. `errorMessage()`
- **Breaking**: **Autocomplete** supports two-way binding on `value` only. Bind the other inputs one way
- **Breaking**: **Async Tasks**: `AsyncTaskFacade` exposes the signals `tasks` and `responseError` instead of `getTasks$()` and `getResponseError$()`
- **Breaking**: **Facet Search** no longer modifies the `categories` it is given. `selected` and `isOpen` set the initial state only; read the current selection from `FacetSearchFacade.getAppliedSearches$()`

- All components work without zone.js

### Fixed
- **Async Tasks**: the table updates without zone.js
- **Async Tasks**: the event stream is closed when the component is destroyed
- **Async Tasks**: a task keeps its name and description when its status changes
- **Async Tasks**: an event stream error shows its cause instead of `undefined`
- **Async Tasks**: a deleted task disappears from the table right away

### Removed
- **Breaking**: **Facet Search**: `trackOptionById`, `trackByChipId` and `getOptionsForCategory`
- **Breaking**: **Async Tasks**: the component's `taskTable`, `taskTableContainer`, `subEvents`, `first` and `isDataLoading` members

---

## [0.2.0] - 2026-12-30

First stable release for Angular 20. No code changes since 0.2.0-a.10.
The 0.x line now receives fixes only; Angular 21 support starts at 1.0.0.

### Changed
- Peer dependency on `@jax-data-science/api-clients` raised to `^0.1.0-a.4`, the first version with term translations

---

## [0.2.0-a.10] - 2026-12-08

### Added
- **Term Browser**: `language` input shows translated term names, falling back to the canonical name; exports `termName`, `termLanguage` and `JdsTerm.translations`

### Removed
- **Breaking**: `NavbarComponent` (`lib-jds-navbar`) and `JdsMenuItem` removed; apps build their own navbar (e.g. on PrimeNG `p-menubar`)
- `@angular/router` is no longer a peer dependency

## [0.2.0-a.9] - 2026-11-13

### Added
- **Navbar**: `mobileLogoPosition` input (`'left'` | `'center'`, default `'left'`) sets where the logo sits when the menu is collapsed

### Changed
- **Navbar**: `items` now defaults to `[]` and `externalLink` to `''`. The old defaults were demo content (an "Explore" menu with a Google News link, and the toolkit's GitHub repo), so an app that left them unset shipped that content. Apps that relied on the defaults must now pass `items` and `externalLink`
- **Navbar**: marked maintenance only in its docs; bug fixes, no new features

### Fixed
- **Navbar**: collapsed (mobile) layout now puts the hamburger on the left, then the logo (left or centered, see `mobileLogoPosition`; the title is hidden), and keeps the end controls on the right
- **Navbar**: the open mobile menu is a full-width panel flush under the bar, with left-aligned, bold rows matching the HPO design, and dark item text (`--jds-navbar-mobile-item-color`, default echo navy-800) instead of the bar's white text. Item icons are hidden in the open menu; submenu arrows still show
- **Navbar**: the hamburger icon now uses the bar's text color and has no hover effect
- **Navbar**: items with `iconEnd` no longer right-align in the mobile menu; the icon is placed after the label instead of reversing the row

---

## [0.2.0-a.8] - 2026-11-04

### Added
- **Term browser**: `--jds-term-browser-padding` custom property for the card padding, so a consumer can tighten it without wrapping the component

### Changed
- **Term browser**: default padding is now `1.5rem 0` (top and bottom only, matching). The 1.5rem left/right padding was removed and the bottom went from 2rem to 1.5rem. Set `--jds-term-browser-padding: 1.5rem 1.5rem 2rem` to restore the old spacing

---

## [0.2.0-a.7] - 2026-10-29

### Added
- **Term browser**: new `JdsTermBrowserComponent` and `JdsTermBrowserFacade` for browsing a term's ancestor tree, loaded from any `OntologyService`

### Chores
- Stopped tracking the generated `components-tailwind.css`

---

## [0.2.0-a.6] - 2026-10-13

### Chores
- Version bump only, released alongside `@jax-data-science/api-clients` 0.1.0-a.2; no changes to the library

---

## [0.2.0-a.5] - 2026-08-20

### Added
- **Autocomplete** (first pass): new component with dropdown capped to 4 items per group / 8 total, query-match highlighting on the ID line, and item hover weight matched to the "show all" footer
- **Docs system**: `ComponentDoc` interfaces and docs barrel; Properties tables and variation code snippets now auto-generated from Compodoc and live demos; docs restructured to match the Figma design; `progress-widget` and `widget-error` ComponentDoc pilots; JSDoc front-matter added for asynctask, facet-search, navbar, auth, and widget-error

### Chores
- Extracted shared `DocBase` so the docs context/tab-content can serve services as well as components

---

## [0.2.0-a.4] - 2026-06-29

### Fixed
- Navbar: icon class resolution now auto-prefixes `pi ` when icon string does not start with `pi pi-`
- Navbar: `routerLink` and external URL rendering split into separate anchor branches, fixing conflict between Angular `RouterLink` and plain `href` targets

---

## [0.2.0-a.3] - 2026-06-23

### Added
- Navbar: `JdsMenuItem` interface extending PrimeNG `MenuItem` with `iconEnd` property for reversed icon placement
- Navbar: expanded PrimeNG menu item feature coverage

### Fixed
- Navbar: icon check bug causing incorrect icon rendering
- Navbar: reversed icon display now renders correctly

### Chores
- Demo app updated to showcase reversed icon feature

---

## [0.2.0-a.2] - 2026-06-19

### Added
- Navbar: icon support via `NavbarConfig`
- Navbar: image-first then icon fallback for logo display
- Navbar: pass-through configuration support
- Navbar: avatar display in auth navbar

### Fixed
- Auth navbar: login/logout bug
- Auth navbar: suppress icon when user metadata is empty
- Navbar: href, disabled, icon, async, and logout prop issues

### Chores
- Removed accidental `package-lock.json`, added to `.gitignore`

---

## [0.2.0-a.1] - 2026-03-12

### Changed
- Updated dependency from api-clients v0.0.2-0 to api-clients v0.1.0-a.0

---

## [0.2.0-a.0] - 2026-03-12

### Changed
- Updated peer dependency from Angular 19 to Angular 20
- Migrated all `*ngIf` usages to the new built-in `@if` control flow syntax
- Migrated all `*ngFor` usages to the new built-in `@for` control flow syntax
- Removed `CommonModule` imports where they were only needed for `NgIf` and `NgFor` directives

---

## [0.1.0-a.1] - 2025-02-11

### Added
- Progress Widget component with dynamic status messaging and optional overlay blocking
- Supports multiple spinner sizes (small, medium, large, extra-large) and configurable positioning
- Follows presentational component pattern with parent-controlled loading state via Angular signals
- Styled Progress Spinner component integrated from `@jax-data-science/themes`

---

## [0.0.2-0] - 2025-12-30

### Notes
This is the baseline release establishing the changelog format. All previous versions (0.0.1-a.x through 0.0.1-0) were developmental releases.

### Current Features
- Angular component library for data science applications
- PrimeNG UI integration with custom theming
- Auth0 authentication support
- Properly packaged TailwindCSS styling
- Requires `@jax-data-science/api-clients ^0.0.2` as peerDependency

### Technical Details
- Build process includes compiled CSS and styling assets
- Component styles render correctly in consuming applications
- PeerDependency on api-clients updated only when features require it