import { ApiResponse, Character } from '../types/character';

const API_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(name?: string): Promise<Character[]> {
  const url = name ? `${API_URL}/?name=${encodeURIComponent(name)}` : API_URL;
  const response = await fetch(url);
  
  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`Помилка завантаження даних: ${response.status} ${response.statusText}`);
  }
  
  const data: ApiResponse = await response.json();
  return data.results;
}

