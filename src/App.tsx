import { useEffect, useState } from 'react';
import { CharacterCard } from './components/CharacterCard';
import { ErrorMessage } from './components/ErrorMessage';
import { Header } from './components/Header';
import { Loader } from './components/Loader';
import { fetchCharacters } from './services/rickAndMortyApi';
import { Character } from './types/character';

export function App() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchCharacters();
      setCharacters(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Невідома помилка при завантаженні даних');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Header />

      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && <Loader />}

        {error && <ErrorMessage message={error} onRetry={loadData} />}

        {!loading && !error && (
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

