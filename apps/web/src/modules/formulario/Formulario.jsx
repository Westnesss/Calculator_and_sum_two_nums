import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { formularioSchema, FORM_DEFAULTS, POST_URL } from "../../models/formularioSchema";
import FormTextSections from "./FormTextSections";
import FormOptionSections from "./FormOptionSections";
import "./Formulario.css";

export default function Formulario({ onBack }) {
  const [feedback, setFeedback] = useState(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(formularioSchema),
    mode: "onTouched",
    defaultValues: FORM_DEFAULTS
  });

  const onSubmit = async (data) => {
    setFeedback(null);
    try {
      const res = await fetch(POST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Server error");
      setFeedback({ type: "success", text: "Formulario enviado con éxito." });
    } catch {
      setFeedback({ type: "error", text: "Error al enviar el formulario." });
    }
  };

  const handleReset = () => {
    reset(FORM_DEFAULTS);
    setFeedback(null);
  };

  return (
    <div className="form-container">
      <header className="form-header">
        <h1>Todos los Elementos de un Formulario en HTML5</h1>
        <p>Referencia visual e interactiva completa de controles, entradas y etiquetas estructurales.</p>
      </header>

      <form onSubmit={handleSubmit(onSubmit)} onReset={handleReset} noValidate>
        <FormTextSections register={register} errors={errors} />
        <FormOptionSections register={register} errors={errors} />

        <fieldset className="form-fieldset">
          <legend className="form-legend">7. Botones Estándar, Dinámicos y de Imagen</legend>
          <div className="form-button-bar">
            <button type="submit" className="form-btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Enviando..." : "Enviar"}
            </button>
            <button type="reset" className="form-btn-secondary">
              Limpiar
            </button>
          </div>
        </fieldset>

        {feedback && <p className={`form-feedback form-${feedback.type}`}>{feedback.text}</p>}
      </form>

      <button type="button" className="form-btn-back" onClick={onBack}>Volver al menú</button>
    </div>
  );
}
