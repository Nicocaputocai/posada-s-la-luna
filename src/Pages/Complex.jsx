import React from 'react';
import { Seo } from '../Components/Seo.jsx';

export default function Complex() {
  const amenities = [
    { icon: "🌳", title: "Amplio Parque", desc: "Espacios verdes rodeados de pinos para relajarse al aire libre." },
    { icon: "☕", title: "Desayuno", desc: "Comenzá el día con opciones caseras y pensadas con calidez." },
    { icon: "📶", title: "Wi-Fi Libre", desc: "Conectividad en todo el complejo para que no te falte nada." },
    { icon: "🚗", title: "Estacionamiento", desc: "Espacio seguro para dejar tu vehículo durante tu estadía." }
  ];

  return (
    <main className="min-h-screen bg-neutral-50 pb-20">
      <Seo 
        title="El Complejo" 
        description="Conocé las instalaciones de nuestra posada: amplio parque, wifi libre, estacionamiento y ambientes cálidos para tu estadía en la costa." 
      />
      {/* Cabecera de la página */}
      <section className="bg-emerald-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">El Complejo</h1>
        <p className="text-emerald-100 max-w-2xl mx-auto font-light text-lg">
          Un entorno natural inmejorable diseñado para compartir momentos de relax y relacionarse con la naturaleza.
        </p>
      </section>

      {/* Sección de Servicios */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {amenities.map((item, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 text-center hover:-translate-y-1 transition-transform duration-300">
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Galería de Fotos (Grid Asimétrico) */}
      <section className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-8 text-center">
          Rincones de la Posada
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]">
          {/* Foto grande (ocupa 2 columnas y 2 filas) */}
          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden shadow-sm bg-gray-200">
            <img src="/images/parque-1.jpg" alt="Parque principal" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          {/* Fotos estándar */}
          <div className="rounded-2xl overflow-hidden shadow-sm bg-gray-200">
            <img src="/images/desayuno.jpg" alt="Desayuno" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <div className="rounded-2xl overflow-hidden shadow-sm bg-gray-200">
            <img src="/images/parque-2.jpg" alt="Sector de relax" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
          <div className="col-span-2 rounded-2xl overflow-hidden shadow-sm bg-gray-200">
            <img src="/images/frente-noche.jpg" alt="Frente iluminado" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" onError={(e) => { e.target.style.display = 'none'; }} />
          </div>
        </div>
      </section>

    </main>
  );
}