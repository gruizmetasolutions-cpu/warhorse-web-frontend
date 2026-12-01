import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const NotFound: React.FC = () => {
  const { i18n } = useTranslation();
  const isEs = i18n.language === 'es';

  return (
    <section className="min-h-[65vh] flex items-center justify-center px-6 py-24 bg-[#141414] text-white">
      <div className="max-w-xl text-center space-y-6">
        <p className="text-sm font-semibold tracking-widest uppercase text-[#F2620F]">
          Error 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
          {isEs ? 'Página no encontrada' : 'Page Not Found'}
        </h1>
        <p className="text-base text-gray-300 leading-relaxed">
          {isEs
            ? 'La dirección que solicitaste no existe o ya no está disponible en Warhorse.'
            : 'The page you requested does not exist or is no longer available on Warhorse.'}
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#F2620F] hover:bg-[#d9550c] text-white font-semibold transition-colors"
          >
            {isEs ? 'Volver al inicio' : 'Back to Home'}
          </Link>
        </div>
      </div>
    </section>
  );
};
