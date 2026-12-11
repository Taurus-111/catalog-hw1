import { useEffect, useState } from 'react';
import { CharacterCard } from './components/CharacterCard';
import { ErrorMessage } from './components/ErrorMessage';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { SearchBar } from './components/SearchBar';
import { fetchCharacters } from './services/rickAndMortyApi';
import { Character } from './types/character';

export function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const loadData = async (query?: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCharacters(query);
      setCharacters(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Невідома помилка при завантаженні даних');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      loadData(searchQuery);
    }, 300);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {loading && <Loader />}

        {error && <ErrorMessage message={error} onRetry={() => loadData(searchQuery)} />}

        {!loading && !error && characters.length === 0 && (
          <div className="text-center py-16 bg-slate-900/50 border border-slate-800/80 rounded-2xl shadow-xl max-w-lg mx-auto">
            <svg
              className="mx-auto h-12 w-12 text-slate-500 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h3 className="text-lg font-medium text-slate-300 mb-1">Нічого не знайдено</h3>
            <p className="text-sm text-slate-500 px-4">
              За запитом <span className="text-emerald-400 font-semibold">«{searchQuery}»</span> персонажів не знайдено. Спробуйте змінити пошуковий запит.
            </p>
          </div>
        )}

        {!loading && !error && characters.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-900 bg-slate-950/80 py-6 text-center text-xs text-slate-500">
        <p>Rick and Morty Catalog • Виконано з використанням Vite, React, TypeScript та Tailwind CSS</p>
      </footer>
    </div>
  );
}

export default App;


