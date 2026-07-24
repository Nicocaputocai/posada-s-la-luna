import React, { useState } from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed w-full z-50 top-0 transition-all duration-300 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Título */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              to="/"
              className="text-2xl font-serif font-bold text-emerald-800 tracking-wide"
            >
              Siguiendo la Luna
            </Link>
          </div>

          {/* Menú Desktop */}
          <nav className="hidden md:flex items-center space-x-8 h-full">
            <Link
              to="/"
              className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Inicio
            </Link>

            {/* Dropdown de Habitaciones (Desktop) CORREGIDO */}
            <div className="relative group h-20 flex items-center">
              <button className="text-gray-600 group-hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors inline-flex items-center gap-1 cursor-pointer">
                Habitaciones
                <svg
                  className="w-4 h-4 transition-transform group-hover:rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {/* Contenedor del menú desplegable: top-full lo empuja abajo, pointer-events-none evita clicks accidentales cuando está oculto */}
              <div className="absolute top-full left-0 w-56 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-[60] pt-1">
                <div className="bg-white rounded-xl shadow-xl py-2 border border-gray-100 transform translate-y-2 group-hover:translate-y-0">
                  <Link
                    to="/habitacion/doble"
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    Habitación Doble
                  </Link>
                  <Link
                    to="/habitacion/triple"
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    Habitación Triple
                  </Link>
                  <Link
                    to="/habitacion/cuadruple"
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  >
                    Habitación Cuádruple
                  </Link>
                  {/* NUEVO LINK DESKTOP */}
                  <Link
                    to="/habitacion/departamento"
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors border-t border-gray-100 mt-1 pt-3"
                  >
                    Depto. Dos Ambientes
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/complejo"
              className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              El Complejo
            </Link>

            <a
              href="/#nosotros"
              className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Nosotros
            </a>

            <Link
              to="/recomendaciones"
              className="text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Recomendaciones
            </Link>
          </nav>

          {/* Botón CTA Desktop */}
          <div className="hidden md:flex items-center">
            <a
              href="https://wa.me/5401156536531"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-emerald-700 transition-colors shadow-md"
            >
              Reservar
            </a>
          </div>

          {/* Botón Menú Mobile */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-600 hover:text-emerald-600 focus:outline-none p-2"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Menú Desplegable Mobile */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl absolute w-full max-h-[85vh] overflow-y-auto z-[60]">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <Link
              to="/"
              onClick={toggleMenu}
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-md"
            >
              Inicio
            </Link>

            <div className="pt-2 pb-2">
              <p className="px-3 text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">
                Habitaciones
              </p>
              <Link
                to="/habitacion/doble"
                onClick={toggleMenu}
                className="block px-3 py-2.5 text-base font-medium text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-md pl-6 border-l-2 border-transparent hover:border-emerald-500"
              >
                Doble (2 Personas)
              </Link>
              <Link
                to="/habitacion/triple"
                onClick={toggleMenu}
                className="block px-3 py-2.5 text-base font-medium text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-md pl-6 border-l-2 border-transparent hover:border-emerald-500"
              >
                Triple (3 Personas)
              </Link>
              <Link
                to="/habitacion/cuadruple"
                onClick={toggleMenu}
                className="block px-3 py-2.5 text-base font-medium text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-md pl-6 border-l-2 border-transparent hover:border-emerald-500"
              >
                Cuádruple (4 Personas)
              </Link>
              {/* NUEVO LINK MOBILE */}
              <Link
                to="/habitacion/departamento"
                onClick={toggleMenu}
                className="block px-3 py-2.5 text-base font-medium text-gray-600 hover:text-emerald-600 hover:bg-gray-50 rounded-md pl-6 border-l-2 border-transparent hover:border-emerald-500 mt-1"
              >
                Depto. Dos Ambientes
              </Link>
            </div>

            <Link
              to="/complejo"
              onClick={toggleMenu}
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-md"
            >
              El Complejo
            </Link>

            <a
              href="/#nosotros"
              onClick={toggleMenu}
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-md"
            >
              Nosotros
            </a>

            <Link
              to="/recomendaciones"
              onClick={toggleMenu}
              className="block px-3 py-3 text-base font-medium text-gray-700 hover:text-emerald-600 hover:bg-gray-50 rounded-md"
            >
              Recomendaciones
            </Link>

            <a
              href="https://wa.me/5401156536531"
              target="_blank"
              rel="noreferrer"
              className="block mt-6 text-center bg-emerald-600 text-white px-5 py-3 rounded-xl text-base font-medium hover:bg-emerald-700"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
