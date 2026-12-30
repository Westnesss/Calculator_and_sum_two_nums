import { useState, useEffect } from "react";
import { searchCharacters } from "../../apis/rickAndMortyApi";
import { useDebounce } from "../../hooks/useDebounce";
import { CharacterCard } from "../../components/CharacterCard";
import { CharacterModal } from "../../components/CharacterModal";
import "./ApiSearch.css";

export default function ApiSearch({ onBack }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const debouncedTerm = useDebounce(searchTerm, 500);
  const activeQuery = submittedQuery ?? debouncedTerm;

  useEffect(() => {
    const controller = new AbortController();

    const fetchCharacters = async () => {
      setIsLoading(true);
      setHasError(false);
      try {
        const results = await searchCharacters(activeQuery, controller.signal);
        setCharacters(results);
      } catch (error) {
        if (error.name !== "AbortError") {
          setHasError(true);
          setCharacters([]);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchCharacters();
    return () => controller.abort();
  }, [activeQuery, retryCount]);

  const handleImmediateSearch = (event) => {
    event.preventDefault();
    setSubmittedQuery(searchTerm);
  };

  return (
    <section className="api-container">
      <header className="api-header">
        <h2 className="api-title">Buscador de Personajes</h2>
        <button type="button" className="api-back-btn" onClick={onBack}>Volver al menú</button>
      </header>

      <form className="api-search-form" onSubmit={handleImmediateSearch}>
        <label htmlFor="api-search-input" className="api-sr-only">Buscar personaje por nombre</label>
        <input id="api-search-input" type="text" className="api-search-input" placeholder="Buscar personaje (ej. Rick, Morty)..." value={searchTerm} onChange={(e) => { setSearchTerm(e.target.value); setSubmittedQuery(null); }} />
        <button type="submit" className="api-search-btn" aria-label="Buscar">🔍</button>
      </form>

      {isLoading && <p className="api-status">Buscando...</p>}

      {!isLoading && hasError && (
        <div className="api-status">
          <p>Ocurrió un error al consultar la API.</p>
          <button type="button" className="api-retry-btn" onClick={() => setRetryCount((prev) => prev + 1)}>Reintentar</button>
        </div>
      )}

      {!isLoading && !hasError && characters.length === 0 && (
        <p className="api-status">No se encontraron personajes</p>
      )}

      {!isLoading && !hasError && characters.length > 0 && (
        <div className="api-grid">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} onSelect={setSelectedCharacter} />
          ))}
        </div>
      )}

      <CharacterModal character={selectedCharacter} onClose={() => setSelectedCharacter(null)} />
    </section>
  );
}