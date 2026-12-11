import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 animate-pulse"></div>
        <div className="absolute inset-0 rounded-full border-4 border-emerald-400 border-t-transparent animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center text-2xl">
          🧪
        </div>
      </div>
      <p className="text-emerald-400 font-semibold text-lg tracking-wide animate-pulse">
        Завантаження мультивсесвіту...
      </p>
    </div>
  );
};
