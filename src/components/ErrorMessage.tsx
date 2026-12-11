import React from 'react';

interface ErrorMessageProps {
  message: string;
  onRetry: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-500/30 rounded-3xl p-8 max-w-md w-full text-center shadow-2xl backdrop-blur-md">
        <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-3xl border border-rose-500/20">
          ⚠️
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Сталася помилка</h3>
        <p className="text-rose-600 dark:text-rose-300 text-sm mb-6 leading-relaxed">
          {message}
        </p>
        <button
          onClick={onRetry}
          className="w-full py-3 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-semibold rounded-xl shadow-lg shadow-emerald-500/20 transition-all duration-200 active:scale-95"
        >
          Спробувати знову
        </button>
      </div>
    </div>
  );
};

