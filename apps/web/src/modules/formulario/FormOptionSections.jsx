import { CHECKLIST_OPTIONS, WORK_MODE_OPTIONS } from "../../models/formularioSchema";

export default function FormOptionSections({ register, errors }) {
  return (
    <>
      <fieldset className="form-fieldset">
        <legend className="form-legend">3. Selección Múltiple (Checklist) y Selección Única</legend>
        <div className="form-grid">
          <div className="form-group">
            <label>Checklist (Múltiples)</label>
            <div className="form-inline-group">
              {CHECKLIST_OPTIONS.map(({ value, label }) => (
                <label key={value} className="form-inline-item">
                  <input type="checkbox" value={value} {...register("interests")} /> {label}
                </label>
              ))}
            </div>
            {errors.interests && <span className="form-error">{errors.interests.message}</span>}
          </div>
          <div className="form-group">
            <label>Opción única (Excluyentes)</label>
            <div className="form-inline-group">
              {WORK_MODE_OPTIONS.map(({ value, label }) => (
                <label key={value} className="form-inline-item">
                  <input type="radio" value={value} {...register("workMode")} /> {label}
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">4. Selectores de Fecha y Tiempo</legend>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="eventDate">Fecha</label>
            <input id="eventDate" type="date" {...register("eventDate")} />
            {errors.eventDate && <span className="form-error">{errors.eventDate.message}</span>}
          </div>
        </div>
      </fieldset>

      <fieldset className="form-fieldset">
        <legend className="form-legend">5. Números, Rangos, Medidores y Salidas (&lt;output&gt;)</legend>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="extraNumber">Número</label>
            <input id="extraNumber" type="number" {...register("extraNumber")} />
          </div>
          <div className="form-group">
            <label htmlFor="volumeRange">Deslizador</label>
            <input id="volumeRange" type="range" min="0" max="100" {...register("volumeRange")} />
          </div>
        </div>
      </fieldset>
    </>
  );
}
