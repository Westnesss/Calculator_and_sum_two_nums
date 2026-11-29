const BASE_URL = "https://rickandmortyapi.com/api/character/";

export async function searchCharacters(name, signal) {
  const encodedName = encodeURIComponent(name.trim());
  const url = `${BASE_URL}?name=${encodedName}&page=1`;

  const response = await fetch(url, { signal });

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
  }

  const data = await response.json();
  return data.results ?? [];
}