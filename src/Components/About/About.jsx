import React from 'react';
import { Link } from 'react-router-dom';

export const About = () => {
  return (
    <section className="py-24 bg-white px-4" id="nosotros">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Columna de Imagen */}
        <div className="relative">
          {/* Imagen principal */}
          <div className="rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="/images/frente.jpg" 
              alt="Frente de la Posada Siguiendo la Luna" 
              className="w-full h-[500px] object-cover hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
          
          {/* Tarjeta flotante de experiencia */}
          <div className="absolute -bottom-8 -right-4 md:-right-8 bg-emerald-800 text-white p-6 md:p-8 rounded-2xl shadow-xl border-4 border-white hidden sm:block">
            <p className="text-4xl font-serif font-bold mb-1">Desde 2012</p>
            <p className="text-sm text-emerald-100 uppercase tracking-wider font-medium">
              Tu casa en el bosque
            </p>
          </div>
        </div>

        {/* Columna de Texto */}
        <div className="lg:pl-8">
          <span className="text-sm uppercase font-bold text-emerald-600 tracking-wider">
            Nuestra Historia
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mt-3 mb-6">
            Más que un hotel, un lugar de encuentro
          </h2>
          
          <div className="space-y-5 text-gray-600 leading-relaxed font-light text-lg">
            <p>
              Situada en el barrio residencial <strong>El Pinar de La Lucila del Mar</strong>, nuestra posada te invita a disfrutar de caminatas por el bosque acompañado del canto de los pájaros, hasta llegar a nuestras amplias playas.
            </p>
            <p>
              Nuestro principal objetivo siempre fue hacer sentir a nuestros huéspedes como en su propia casa. Atendemos con calidez y estamos presentes las 24 horas, lo que nos ha permitido nutrirnos de diversas experiencias a lo largo de los años.
            </p>
            <p>
              No quisimos ser un hotel ni un hostel, tampoco un complejo de departamentos. Quisimos ser la <strong>Posada de mar Siguiendo la luna</strong>. Un entorno natural inmejorable para compartir momentos de relax.
            </p>
          </div>

          <div className="mt-10">
            <Link 
              to="/complejo" 
              className="inline-flex items-center gap-2 text-emerald-700 font-semibold hover:text-emerald-800 transition-colors group"
            >
              Conocé más sobre nuestro complejo
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
};