import "./CharacterCard.css";

export function CharacterCard({ character, onSelect }) {
  return (
    <article
      className="api-card"
      onClick={() => onSelect(character)}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(character);
        }
      }}
    >
      <img
        className="api-card-image"
        src={character.image}
        alt={character.name}
        loading="lazy"
      />
      <div className="api-card-body">
        <h3 className="api-card-title">{character.name}</h3>
        <p className="api-card-meta">Especie: {character.species}</p>
        <p className="api-card-meta">Estado: {character.status}</p>
      </div>
    </article>
  );
}