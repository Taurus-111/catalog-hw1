import { ApiResponse, Character } from '../types/character';

const API_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters(): Promise<Character[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`Помилка завантаження даних: ${response.status} ${response.statusText}`);
  }
  const data: ApiResponse = await response.json();
  return data.results;
}
