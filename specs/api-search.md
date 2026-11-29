# Technical Specification — API Search Module (`feature/api-search`)

## 1. Objective
Implement the character search module consuming the public Rick and Morty API (`https://rickandmortyapi.com/api/character/`), supporting debounced input queries and immediate button-triggered searches, canceling stale requests with `AbortController`, and displaying full character details inside an accessible modal dialog.

## 2. Architecture & File Structure
- `apps/web/src/apis/rickAndMortyApi.js`: HTTP service module using native `fetch`.
- `apps/web/src/hooks/useDebounce.js`: Custom React hook delaying search term updates (`500ms`).
- `apps/web/src/components/CharacterCard.jsx` & `CharacterCard.css`: Individual character card component rendered inside a responsive grid.
- `apps/web/src/components/CharacterModal.jsx` & `CharacterModal.css`: Accessible modal dialog displaying expanded character details.
- `apps/web/src/modules/api-search/ApiSearch.jsx` & `ApiSearch.css`: Main module view integrated into `App.jsx` via the `onBack` prop.

## 3. Inputs & Outputs
- **Module Entry Prop:** `onBack` (`function`) — navigates back to the `"dashboard"` view.
- **User Inputs:** Text input (`searchTerm`) and click/keyboard events on the search button (`🔍`), `"Reintentar"` button, `"Volver al menú"` button, character cards, and modal close triggers.
- **API Endpoint:** `GET https://rickandmortyapi.com/api/character/?name={encodedName}&page=1`.
- **UI States & Outputs (Spanish interface strings):**
  - Loading state: `"Buscando..."`.
  - Empty results state: `"No se encontraron personajes"`.
  - Network error state: Error message + `"Reintentar"` button.
  - Responsive card grid (`repeat(auto-fill, minmax(200px, 1fr))`, `gap: 16px`) showing character image, name, species, and status.
  - Accessible modal (`role="dialog"`, `aria-modal="true"`) displaying enlarged image on the left and name, status, species, gender, origin (`origin.name`), location (`location.name`), and episode count (`episode.length`) on the right.

## 4. Edge Cases
1. **HTTP 404 Response:** When no characters match the query, the API returns `404`. `searchCharacters` must catch status `404` and return an empty array `[]` instead of throwing a network error.
2. **Request Concurrency & Cancellation:** Rapid typing or immediate button searches must abort in-flight requests using `AbortController`. `AbortError` exceptions must be ignored silently without triggering the error UI state.
3. **Debounced vs. Immediate Search:** Typing updates the query after a `500ms` debounce delay; clicking the search button triggers the query immediately without waiting for the timer.
4. **Modal Dismissal & Responsiveness:** The modal must close via the `X` button (with `aria-label`), backdrop click, or pressing the `Escape` key. On viewports narrower than `600px`, the image and details stack vertically in a single column.

## 5. Acceptance Criteria
- Every source file remains under ~100 lines and uses English exclusively for all identifiers, functions, props, comments, and tests; visible UI copy is in Spanish.
- No external packages are added to `package.json`, and no files outside Persona C's scope are modified.
- Clicking `"Volver al menú"` invokes `onBack()` cleanly.