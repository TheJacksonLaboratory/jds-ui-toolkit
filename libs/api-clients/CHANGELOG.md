# Changelog

All notable changes to the @jax-data-science/api-clients library will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- `provideMvar()` and `provideSnpGrid()` configure the MVAR and SNP grid clients in an application's or route's `providers`

### Changed
- **Breaking**: requires Angular 21

### Removed
- **Breaking**: `MvarClientModule` and `SnpGridClientModule`. Replace `MvarClientModule.forRoot(url)` with `provideMvar({ apiUrl: url })`, and `SnpGridClientModule.forRoot(url)` with `provideSnpGrid({ apiUrl: url })`

## [0.1.0] - 2026-12-30

First stable release for Angular 20. No code changes since 0.1.0-a.4.
The 0.x line now receives fixes only; Angular 21 support starts at 1.0.0.

## [0.1.0-a.4] - 2026-12-08

### Added
- `OntologyTerm` carries `translations` (`OntologyTermTranslation`: language, name, definition, status) when the backend reports them; `JaxOntologyService` lowercases their language codes

## [0.1.0-a.3] - 2026-10-29

### Added
- `buildTermTree()` builds the tree of positions a term's ancestors occupy, for rendering an ontology's ancestor graph as a tree
- `OntologyTerm` carries the ids of its parents

### Changed
- **Breaking**: the JAX ontology client no longer fetches a remote catalog on construction; the API root is provided through the `JAX_ONTOLOGY_API_ROOT` token and the ontology is taken from the term id's prefix
- **Breaking**: the `Ontology` enum is removed
- Term ids without a prefix fail with `OntologyPrefixError` instead of building an undefined URL

### Fixed
- Search, term, and relation responses are mapped to their actual shapes, so `data` and `object` no longer read `undefined`
- `term()` includes the missing `/terms` path segment
- OLS adapter: IRIs are encoded so classes no longer return 404, ancestors are read from `hierarchicalAncestors`, and the descendant count is carried through

### Chores
- Removed an unreferenced copy of the base service

---

## [0.1.0-a.2] - 2026-10-13

### Added
- `SnpGridService.getGenotypeDownloadURLForCurrentData()` accepts an optional `options` argument (`assembly`, `genes`, `rsids`) so GRCm39 downloads can send the assembly and the locations as entered by the user

### Changed
- **Breaking**: `ISADataService.getMeasureSeriesMetadata()` no longer takes a `studyIds` parameter, and the `study_id` fields are removed from the ISA data model types

### Fixed
- JSDoc for `ISADataService.getMeasureSeriesCharacteristics()` described the wrong return value

---

## [0.1.0-a.1] - 2026-08-20

### Added
- Service docs (Compodoc-generated Methods tables) for the mvar, snp-grid, asynctask, isa-data, and ontology services
- `ServiceDoc` model and services docs barrel

---

## [0.1.0-a.0] - 2026-03-12

### Changed
- Updated peer dependency from Angular 19 to Angular 20
- Migrated all `*ngIf` usages to the new built-in `@if` control flow syntax
- Migrated all `*ngFor` usages to the new built-in `@for` control flow syntax
- Removed `CommonModule` imports where they were only needed for `NgIf` and `NgFor` directives

---

## [0.0.2-0] - 2025-12-30

### Changed
- **Changelog Reset**: Starting fresh with version 0.0.2-0 for cleaner version history
- Updated snp-grid-client to remove auto-fetching on initialization in favor of explicit API calls

### Added
- ISA Data service for fetching study metadata
- MeasureSeriesMetadata model now includes units for measurement, treatment, and initiated at age

### Notes
- This version consolidates previous prerelease iterations (0.0.1-a.1, 0.0.4-1)
- Core functionality includes HTTP client architecture, service layer, and data models
- For questions or issues, please contact the development team

---

## Historical Versions (Prior to Changelog Reset)

Previous versions (0.0.1-0 through 0.0.4-1) were developmental releases. Key features implemented during this period:
- Basic service architecture
- Core HTTP client functionality
- ISA Data service
- SNP Grid client
- MeasureSeriesMetadata models
