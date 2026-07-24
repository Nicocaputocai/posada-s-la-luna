import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        
        {/* Columna 1: Marca y descripción */}
        <div>
          <h3 className="text-2xl font-serif font-bold text-white mb-4 tracking-wide">
            Siguiendo la Luna
          </h3>
          <p className="text-sm text-gray-400 leading-relaxed font-light mb-6 pr-4">
            Posada de mar en El Pinar de La Lucila. Un refugio pensado como una gran casa familiar para descansar y reconectar con la naturaleza.
          </p>
        </div>

        {/* Columna 2: Enlaces Rápidos */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
            Navegación
          </h4>
          <ul className="space-y-3">
            <li>
              <Link to="/" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                Inicio
              </Link>
            </li>
            <li>
              <Link to="/complejo" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                El Complejo
              </Link>
            </li>
            <li>
              <Link to="/nosotros" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                Nuestra Historia
              </Link>
            </li>
            <li>
              <Link to="/recomendaciones" className="text-sm text-gray-400 hover:text-emerald-400 transition-colors">
                Recomendaciones
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 3: Ubicación y Contacto */}
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-5">
            Contacto
          </h4>
          <div className="space-y-3 font-light text-sm text-gray-400">
            <p className="flex items-start gap-3">
              <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Santa Fe 891<br/>La Lucila del Mar, Buenos Aires</span>
            </p>
            <p className="flex items-center gap-3">
              <svg className="w-5 h-5 text-emerald-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="font-medium text-emerald-100">(+54) 011 5653-6531</span>
            </p>
          </div>
        </div>

      </div>

      {/* Barra de Copyright */}
      <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-light">
        <p>© {new Date().getFullYear()} Posada Siguiendo la Luna. Todos los derechos reservados.</p>
        <p>Diseñada y desarrollada por <a href="www.divisioncode.net.ar">The Division Code </a> </p>
      </div>
    </footer>
  );
};