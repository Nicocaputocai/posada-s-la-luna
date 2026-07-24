import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { Seo } from '../Components/Seo.jsx';

// Importamos los estilos de Swiper
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Nuestra base de datos de habitaciones
const ROOMS_DB = {
  'doble': {
    title: 'Habitación Doble',
    capacity: '2 Personas',
    description: 'Espacio íntimo tipo monoambiente equipado para parejas o viajeros solitarios. Cuenta con todo lo necesario para una estadía súper confortable a pasos del bosque.',
    amenities: ['Kitchinette equipada', 'Wi-Fi libre', 'Parrilla compartida', 'Baño Privado', 'TV con cable', 'Ropa blanca'],
    images: ['/images/hab-doble.jpg', '/images/hab-doble-2.jpg', '/images/hab-doble-3.jpg']
  },
  'triple': {
    title: 'Habitación Triple',
    capacity: '3 Personas',
    description: 'Amplia y luminosa, con distribución cómoda para pequeñas familias o grupos de amigos. Ideal para descansar después de un día de playa.',
    amenities: ['Kitchinette equipada', 'Wi-Fi libre', 'Parrilla', 'Deck con vista al parque', 'TV con cable', 'Ropa blanca'],
    images: ['/images/hab-triple.jpg', '/images/hab-triple-2.jpg', '/images/hab-triple-3.jpg']
  },
  'cuadruple': {
    title: 'Habitación Cuádruple',
    capacity: '4 Personas',
    description: 'Pensada para la comodidad familiar con independencia total. Ambientes separados y salida directa a las áreas comunes del complejo.',
    amenities: ['Cocina completa', 'Wi-Fi libre', 'Parrilla individual', 'Espacio exterior privado', 'TV con cable', 'Ropa blanca'],
    images: ['/images/hab-cuadruple.jpg', '/images/hab-cuadruple-2.jpg', '/images/hab-cuadruple-3.jpg']
  },
  // AGREGAMOS EL DEPARTAMENTO ACÁ:
  'departamento': {
    title: 'Departamento Dos Ambientes',
    capacity: 'Hasta 4 Personas',
    description: 'Diseñado para quienes buscan sentirse como en casa frente al mar. Cuenta con una habitación principal y un área de estar separada, ideal para disfrutar de estadías más largas con total independencia.',
    amenities: ['Cocina completa con horno', 'Habitación separada', 'Wi-Fi libre', 'Parrilla privada', 'TV con cable', 'Ropa blanca'],
    images: ['/images/depto-1.jpg', '/images/depto-2.jpg', '/images/depto-3.jpg'] // Ajustá los nombres de las fotos
  }
};

export default function RoomDetail() {
  // Obtenemos el ID de la URL (ej: "doble", "triple")
  const { id } = useParams();
  const room = ROOMS_DB[id];

  // Si alguien escribe una URL que no existe (ej: /habitacion/quintuple), lo mandamos al inicio
  if (!room) {
    return <Navigate to="/" replace />;
  }

  const wppText = `¡Hola! Quisiera consultar disponibilidad para la ${room.title}.`;

  return (
    <main className="min-h-screen bg-neutral-50 pb-20">
      <Seo 
        title={room.title} 
        description={`Conocé nuestra ${room.title} para ${room.capacity}. ${room.description}`} 
      />

      {/* Cabecera */}
      <section className="bg-emerald-900 text-white py-16 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">{room.title}</h1>
        <span className="bg-emerald-700 text-emerald-100 text-sm px-4 py-1.5 rounded-full font-bold uppercase tracking-wide">
          Capacidad: {room.capacity}
        </span>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        
        {/* Columna Izquierda: Carrusel de Fotos */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] bg-gray-200">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            className="w-full h-full"
          >
            {room.images.map((img, index) => (
              <SwiperSlide key={index}>
                <img 
                  src={img} 
                  alt={`${room.title} foto ${index + 1}`} 
                  className="w-full h-full object-cover"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Columna Derecha: Info y Reserva */}
        <div className="flex flex-col justify-center">
          <h2 className="text-2xl font-serif font-bold text-gray-900 mb-4">Detalles del alojamiento</h2>
          <p className="text-gray-600 leading-relaxed text-lg mb-8">
            {room.description}
          </p>
          
          <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Servicios incluidos</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
            {room.amenities.map((item, i) => (
              <li key={i} className="flex items-center gap-2 text-gray-700">
                <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex gap-4">
            <a 
              href={`https://wa.me/5401156536531?text=${encodeURIComponent(wppText)}`}
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors shadow-md flex-1 text-center"
            >
              Consultar fechas
            </a>
            <Link 
              to="/" 
              className="bg-white border-2 border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50 font-semibold py-3 px-8 rounded-xl transition-colors text-center"
            >
              Volver
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}