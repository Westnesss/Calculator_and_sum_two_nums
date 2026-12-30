import { BROWSER_OPTIONS, TECH_GROUPS, TOOLS } from "../../models/formularioSchema";

export default function FormTextSections({ register, errors }) {
  return (
    <>
      <fieldset className="form-fieldset">
        <legend className="form-legend">1. Campos de Texto y Búsqueda</legend>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="simpleText">Texto simple</label>
            <input id="simpleText" type="text" placeholder="Ej. Bryan Flores" {...register("simpleText")} />
            {errors.simpleText && <span className="form-error">{errors.simpleText.message}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="webUrl">Dirección web</label>
            <input id="webUrl" type="url" placeholder="https://ejemplo.com" {...register("webUrl")} />
            {errors.webUrl && <span className="form-error">{errors.webUrl.message}</span>}
          </div>
          <div className="form-group full-width">
            <label htmlFor="multilineText">Área de texto multilínea</label>
            <textarea id="multilineText" rows={3} placeholder="Escribe un párrafo o descripción extensa..." {...register("multilineText")} />
            {errors.multilineText && <span className="form-error">{errors.multilineText.message}</span>}
          </div>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">2. Listas Desplegables, Agrupadas y Autocompletado</legend>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="technology">Lista desplegable</label>
            <select id="technology" {...register("technology")}>
              <option value="">-- Selecciona una opción --</option>
              {TECH_GROUPS.map(({ label, items }) => (
                <optgroup key={label} label={label}>
                  {items.map(([val, text]) => <option key={val} value={val}>{text}</option>)}
                </optgroup>
              ))}
            </select>
            {errors.technology && <span className="form-error">{errors.technology.message}</span>}
          </div>
          <div className="form-group">
            <label htmlFor="tools">Lista múltiple</label>
            <select id="tools" multiple size={4} {...register("tools")}>
              {TOOLS.map(([val, text]) => <option key={val} value={val}>{text}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="browser">Autocompletado</label>
            <input id="browser" list="browser-list" placeholder="Escribe o elige..." {...register("browser")} />
            <datalist id="browser-list">{BROWSER_OPTIONS.map((b) => <option key={b} value={b} />)}</datalist>
            {errors.browser && <span className="form-error">{errors.browser.message}</span>}
          </div>
        </div>
      </fieldset>
    </>
  );
}
