import React, { useEffect } from 'react';
import { Character } from '../types/character';

interface CharacterModalProps {
  character: Character | null;
  onClose: () => void;
}

export const CharacterModal: React.FC<CharacterModalProps> = ({ character, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  if (!character) return null;

  const getStatusColor = (status: Character['status']) => {
    switch (status) {
      case 'Alive':
        return 'bg-emerald-500';
      case 'Dead':
        return 'bg-rose-500';
      default:
        return 'bg-slate-400';
    }
  };

  const hasValidValue = (val: string | number | undefined | null) => {
    if (val === undefined || val === null) return false;
    if (typeof val === 'string') {
      const trimmed = val.trim().toLowerCase();
      if (trimmed === '' || trimmed === 'unknown' || trimmed === 'null' || trimmed === 'undefined') {
        return false;
      }
    }
    return true;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 flex flex-col max-h-[90vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Кнопка закриття */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-900/50 hover:bg-slate-900/70 text-white backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500"
          aria-label="Закрити модальне вікно"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Велике зображення */}
        {hasValidValue(character.image) && (
          <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-950 overflow-hidden">
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-full object-cover"
            />
            {hasValidValue(character.gender) && (
              <div className="absolute bottom-4 left-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
                {character.gender}
              </div>
            )}
          </div>
        )}

        {/* Контент */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div>
            {hasValidValue(character.name) && (
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {character.name}
              </h2>
            )}

            {(hasValidValue(character.status) || hasValidValue(character.species)) && (
              <div className="flex items-center gap-2 mb-4">
                {hasValidValue(character.status) && (
                  <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor(character.status)} shadow-sm`} />
                )}
                <span className="text-sm font-medium text-slate-600 dark:text-slate-300 capitalize">
                  {[hasValidValue(character.status) ? character.status : '', hasValidValue(character.species) ? character.species : ''].filter(Boolean).join(' - ')}
                </span>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3 text-sm">
            {hasValidValue(character.gender) && !character.image && (
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500">Стать:</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{character.gender}</span>
              </div>
            )}

            {hasValidValue(character.origin?.name) && (
              <div className="flex flex-col py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500 text-xs mb-1">Походження (Origin):</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{character.origin.name}</span>
              </div>
            )}

            {hasValidValue(character.location?.name) && (
              <div className="flex flex-col py-1 border-b border-slate-100 dark:border-slate-800/60">
                <span className="text-slate-400 dark:text-slate-500 text-xs mb-1">Поточна локація (Location):</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{character.location.name}</span>
              </div>
            )}

            {character.episode && Array.isArray(character.episode) && character.episode.length > 0 && (
              <div className="flex flex-col py-1">
                <span className="text-slate-400 dark:text-slate-500 text-xs mb-1">Кількість епізодів:</span>
                <span className="text-slate-800 dark:text-slate-200 font-medium">{character.episode.length}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
