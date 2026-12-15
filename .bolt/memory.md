# Project memory

## Product intent & audience

- Academic individual project: "Rick and Morty Dashboard" — a responsive React (Vite) frontend consuming the official Rick and Morty API (no custom backend, no static/sample data).
- Two pages only: "Personagens" (characters: image, name, status, species, gender, origin, location; search by name; filters by status/species/gender; API pagination) and "Episódios" (name, code e.g. S01E01, air date, season/episode number extracted from code; search by name or code; pagination).
- All UI text must be in Brazilian Portuguese (PT-BR); English only for proper names, API values, technical identifiers.
- Repository must be named exactly `dashboardRickAndMorty`; root must include README.md (PT-BR, with `[STUDENT NAME - TO BE FILLED IN]` / `[STUDENT REGISTRATION NUMBER - TO BE FILLED IN]` placeholders — never invent student info), MIT LICENSE, complete .gitignore (node_modules, dist, .env, logs, cache, temp, editor config).
- No authentication or secure storage involved; app is fully public client-side.

## Brand personality & voice

- Rick and Morty universe themed but mature/modern — explicitly avoid childish layouts and excessive visual effects.
- Clean, organized, accessible; consistent identity across pages.

## Visual design & UX direction

- Dark background with green and cyan highlights; modern typography.
- Card-based layout with character images; shared component system: CampoBusca, SeletorFiltro, Paginacao, EstadoCarregamento, EstadoErro, EstadoVazio.
- Loading state uses a portal-style animation; error state has "Tentar novamente" retry button; empty state offers action to clear filters/search.
- Status shown as colored badge (Vivo/Morto/Desconhecido).
- Responsive across desktop, tablet, mobile; accessible, clearly labeled controls.
- Shared `App.css` / `index.css` theme; navigation header with the two page links.

## Decisions, constraints & rationale

- Pure frontend; all data via live HTTP/JSON from `https://rickandmortyapi.com/api/character` and `/api/episode`; server-side pagination (prev/next + page numbers) and API-supported query params for search/filters.
- PT-BR translations centralized in `src/services/traducoes.js`; API access in `src/services/api.js`.
- Structure: `src/pages/`, `src/components/cards/`, `src/components/ui/`, `src/services/`.
- ESLint prop-types rule disabled (no PropTypes in project); unused imports/re-exports cleaned.
- Internet connection required at runtime; no mock data fallback by design.
- Student identity fields intentionally left as placeholders in README.

## Open questions & assumptions

- Student name and registration number still need to be filled in README by the user.
- Build and lint pass; no browser available in the build environment, so runtime behavior (pagination, filters, responsive layout) needs user verification in preview.
- Git default branch (main vs master) depends on user configuration for publishing steps.