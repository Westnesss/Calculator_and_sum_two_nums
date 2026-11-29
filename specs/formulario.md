# Form Module (Formulario)

## Goal
Implement the registration form matching the visual specification from the images using React Hook Form and Zod, containing only the specified controls and buttons.

## Inputs
- Props: `{ onBack: Function }`
- Section 1 (Text & Search):
  - `simpleText`: string (type="text", placeholder="Ej. Bryan Flores")
  - `webUrl`: string (type="url", placeholder="https://ejemplo.com")
  - `multilineText`: string (<textarea>, placeholder="Escribe un párrafo o descripción extensa...")
- Section 2 (Selects & Autocomplete):
  - `technology`: string (<select> with <optgroup> for Frontend and Backend)
  - `tools`: string[] (<select multiple> with Docker, Git / GitHub, AWS Cloud, PostgreSQL)
  - `browser`: string (<input list> with <datalist> for Google Chrome, Mozilla Firefox, Microsoft Edge)
- Section 3 (Checklist & Radio):
  - `interests`: string[] (checkboxes: Desarrollo Web [checked], Cloud Computing, Business Intelligence)
  - `workMode`: string (radio: Remoto [checked], Híbrido, Presencial)
- Section 4 (Date & Time):
  - `eventDate`: string (type="date")
- Section 5 (Numbers & Range):
  - `extraNumber`: number (type="number", default=10)
  - `volumeRange`: number (type="range", default=50)

## Outputs
- Buttons (Section 7 as shown in images):
  - Submit button: Enviar (`<button type="submit">`)
  - Reset button: Limpiar (`<button type="reset">`)
  - Navigation button: Volver al menú (`onBack`)
- Asynchronous POST delivery to `https://jsonplaceholder.typicode.com/posts`
- Success and error feedback banners

## Edge Cases
- Invalid URL format rejected.
- Missing required fields caught on submit and touch.
- Simultaneous submission locked while `isSubmitting` is true.
- Network errors caught with feedback banner without erasing form data.
- Reset button clears inputs back to initial defaults.

## Acceptance Criteria
- Matches controls and badges shown in images.
- Only the two action buttons shown in Image 7 plus `onBack` navigation.
- Validated via React Hook Form and Zod schema.
- All source files strictly under 100 lines.
