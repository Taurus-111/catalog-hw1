import React from 'react';
import { Character } from '../types/character';

interface CharacterCardProps {
  character: Character;
  onClick: () => void;
}

export const CharacterCard: React.FC<CharacterCardProps> = ({ character, onClick }) => {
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

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-slate-800/90 rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700/60 hover:border-emerald-500/50 transition-all duration-300 hover:scale-[1.02] flex flex-col group cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={character.image}
          alt={character.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
          {character.gender}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1 mb-2">
            {character.name}
          </h3>
          
          <div className="flex items-center gap-2 mb-4">
            <span className={`inline-block w-3 h-3 rounded-full ${getStatusColor(character.status)} shadow-sm`} />
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 capitalize">
              {character.status} - {character.species}
            </span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 space-y-2 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <span className="text-slate-400 dark:text-slate-500 block">Останнє відоме місце знаходження:</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium truncate block">{character.location.name}</span>
          </div>
          <div>
            <span className="text-slate-400 dark:text-slate-500 block">Походження:</span>
            <span className="text-slate-800 dark:text-slate-200 font-medium truncate block">{character.origin.name}</span>
          </div>
        </div>
      </div>
    </div>
  );
};


