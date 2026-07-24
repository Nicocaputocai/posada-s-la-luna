import React from 'react';
import { Link } from 'react-router-dom';

const ROOMS_DATA = [
  {
    id: 'doble',
    title: 'Habitación Doble',
    capacity: '2 Personas',
    description: 'Espacio íntimo tipo monoambiente equipado para parejas o viajeros solitarios.',
    amenities: ['Kitchinette', 'Wi-Fi', 'Parrilla', 'Baño Privado', 'TV'],
    image: '/images/hab-doble.jpg'
  },
  {
    id: 'triple',
    title: 'Habitación Triple',
    capacity: '3 Personas',
    description: 'Amplia y luminosa, con distribución cómoda para pequeñas familias o grupos de amigos.',
    amenities: ['Kitchinette', 'Wi-Fi', 'Parrilla', 'Deck con vista'],
    image: '/images/hab-triple.jpg'
  },
  {
    id: 'cuadruple',
    title: 'Habitación Cuádruple',
    capacity: '4 Personas',
    description: 'Pensada para la comodidad familiar con independencia total y salida directa al parque.',
    amenities: ['Cocina completa', 'Wi-Fi', 'Parrilla individual', 'Patio privado'],
    image: '/images/hab-cuadruple.jpg'
  },
  // NUEVO DEPARTAMENTO
  {
    id: 'departamento',
    title: 'Depto. Dos Ambientes',
    capacity: 'Hasta 4 Personas',
    description: 'Máxima amplitud y privacidad. Cuenta con habitación principal separada y área de estar, ideal para estadías prolongadas.',
    amenities: ['Cocina completa', 'Ambientes separados', 'Wi-Fi', 'Parrilla', 'TV'],
    image: '/images/depto.jpg' // Asegurate de subir esta imagen
  }
];

export const Rooms = () => {
  return (
    <section className="py-20 bg-neutral-50 px-4" id="habitaciones">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="uppercase tracking-widest text-sm font-semibold text-emerald-600">
            Alojamiento
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-2">
            Nuestras Habitaciones
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            Pequeños monoambientes independientes y departamentos diseñados para brindarte la comodidad de tu casa con la tranquilidad del bosque y el mar.
          </p>
        </div>

        {/* Cambiamos a md:grid-cols-2 lg:grid-cols-4 para que entren los 4 perfecto */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {ROOMS_DATA.map((room) => (
            <div key={room.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col hover:shadow-xl transition-shadow duration-300 group">
              <div className="relative h-56 overflow-hidden bg-gray-200">
                <img 
                  src={room.image} 
                  alt={room.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-emerald-800 text-xs px-3 py-1.5 rounded-full font-bold uppercase tracking-wide shadow-sm">
                  {room.capacity}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{room.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                    {room.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {room.amenities.map((item, idx) => (
                      <span key={idx} className="bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-md border border-emerald-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <Link 
                  to={`/habitacion/${room.id}`}
                  className="block text-center w-full bg-white border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white font-semibold py-3 rounded-xl transition-colors duration-200"
                >
                  Ver más detalles
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};