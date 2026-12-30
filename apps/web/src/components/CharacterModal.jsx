import { useEffect } from "react";
import "./CharacterModal.css";

export function CharacterModal({ character, onClose }) {
  useEffect(() => {
    if (!character) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [character, onClose]);

  if (!character) return null;

  return (
    <div className="api-modal-backdrop" onClick={onClose}>
      <div
        className="api-modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-label={`Detalles de ${character.name}`}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="api-modal-close"
          aria-label="Cerrar ventana de detalles"
          onClick={onClose}
        >
          X
        </button>

        <img
          className="api-modal-image"
          src={character.image}
          alt={character.name}
        />

        <div className="api-modal-details">
          <h3 className="api-modal-title">{character.name}</h3>
          <p><strong>Estado:</strong> {character.status}</p>
          <p><strong>Especie:</strong> {character.species}</p>
          <p><strong>Género:</strong> {character.gender}</p>
          <p><strong>Origen:</strong> {character.origin?.name}</p>
          <p><strong>Ubicación:</strong> {character.location?.name}</p>
          <p><strong>Episodios:</strong> {character.episode?.length ?? 0}</p>
        </div>
      </div>
    </div>
  );
}