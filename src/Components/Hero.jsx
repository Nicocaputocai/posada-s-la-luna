// components/Hero.jsx
import React, { useState } from 'react';

export const Hero = () => {
  const [guests, setGuests] = useState('2');
  const [dates, setDates] = useState('');

  const handleConsult = (e) => {
    e.preventDefault();
    const text = `¡Hola! Quisiera consultar disponibilidad para ${guests} persona(s)${dates ? ` para las fechas: ${dates}` : ''}.`;
    const whatsappUrl = `https://wa.me/5401156536531?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section className="relative h-[85vh] flex items-center justify-center text-white">
      {/* Background overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('/images/hero-parque.jpg')` }}
      >
        <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-3xl px-4">
        <span className="uppercase tracking-widest text-xs md:text-sm font-semibold text-emerald-300">
          La Lucila del Mar • Entre el bosque y el mar
        </span>
        <h1 className="text-4xl md:text-6xl font-serif font-bold mt-2 mb-4 leading-tight">
          Vení a vivir la experiencia Siguiendo la Luna
        </h1>
        <p className="text-base md:text-lg text-gray-200 mb-8 max-w-xl mx-auto font-light">
          Un refugio pensado como una gran casa familiar para disfrutar del relax y la naturaleza.
        </p>

        {/* Quick WhatsApp Inquiry Bar */}
        <form 
          onSubmit={handleConsult}
          className="bg-white/95 backdrop-blur-md p-3 rounded-2xl shadow-2xl text-gray-800 flex flex-col md:flex-row gap-3 items-center max-w-2xl mx-auto"
        >
          <div className="flex-1 w-full text-left px-3">
            <label className="block text-xs uppercase font-bold text-gray-500">Huéspedes</label>
            <select 
              value={guests} 
              onChange={(e) => setGuests(e.target.value)}
              className="w-full bg-transparent font-medium focus:outline-none cursor-pointer text-gray-800"
            >
              <option value="2" className="text-gray-900 bg-white">2 Personas (Doble)</option>
              <option value="3" className="text-gray-900 bg-white">3 Personas (Triple)</option>
              <option value="4" className="text-gray-900 bg-white">4+ Personas (Cuádruple / Familiar)</option>
            </select>
          </div>

          <div className="flex-1 w-full text-left px-3 border-t md:border-t-0 md:border-l border-gray-200 pt-2 md:pt-0">
            <label className="block text-xs uppercase font-bold text-gray-500">Fecha Estimada</label>
            <input 
              type="text" 
              placeholder="Ej: Enero / Fin de semana" 
              value={dates}
              onChange={(e) => setDates(e.target.value)}
              className="w-full bg-transparent font-medium focus:outline-none placeholder-gray-400 text-gray-800"
            />
          </div>

          <button 
            type="submit"
            className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 whitespace-nowrap shadow-md active:scale-[0.98]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.842-1.001z"/>
            </svg>
            Consultar disponibilidad
          </button>
        </form>
      </div>
    </section>
  );
};