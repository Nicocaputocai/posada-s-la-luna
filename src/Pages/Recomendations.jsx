import React from 'react';
import { Seo } from '../Components/Seo.jsx';

export default function Recomendations() {
  const recommendations = [
    {
      category: "Paseos y Naturaleza",
      items: [
        {
          title: "El Pinar",
          desc: "Un bosque increíble ideal para caminatas matutinas, mates por la tarde o simplemente disfrutar del aire puro y el canto de los pájaros.",
          icon: "🌲"
        },
        {
          title: "Muelle de La Lucila",
          desc: "El clásico muelle de madera. Excelente punto panorámico para sacar fotos al amanecer o probar suerte con la pesca.",
          icon: "🎣"
        }
      ]
    },
    {
      category: "Gastronomía Local",
      items: [
        {
          title: "Mariscos y Pescados",
          desc: "El centro de La Lucila ofrece excelentes marisquerías. Te recomendamos probar las rabas o la pesca del día en los restós frente al mar.",
          icon: "🍤"
        },
        {
          title: "Opciones Inclusivas",
          desc: "Muchos de los locales del centro y Costa del Este (a pocos minutos) ya cuentan con excelentes menúes vegetarianos y sin TACC.",
          icon: "🥗"
        }
      ]
    },
    {
      category: "Datos Útiles",
      items: [
        {
          title: "Supermercados",
          desc: "Tenés proveedurías a pocas cuadras de la posada para abastecer la kitchinette de tu habitación sin necesidad de usar el auto.",
          icon: "🛒"
        },
        {
          title: "Movilidad",
          desc: "El barrio es súper tranquilo y seguro para moverse en bicicleta o caminando a cualquier hora del día.",
          icon: "🚲"
        }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-neutral-50 pb-20">
      <Seo 
        title="Recomendaciones" 
        description="Descubrí todo lo que podés hacer durante tu estadía en La Lucila del Mar." 
      />

      {/* Cabecera */}
      <section className="bg-emerald-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Recomendaciones</h1>
        <p className="text-emerald-100 max-w-2xl mx-auto font-light text-lg">
          Te dejamos nuestros lugares favoritos y tips para que le saques el máximo provecho a tu estadía en La Lucila del Mar.
        </p>
      </section>

      {/* Grilla de Recomendaciones */}
      <section className="max-w-7xl mx-auto px-4 py-16 space-y-16">
        {recommendations.map((group, index) => (
          <div key={index}>
            <h2 className="text-2xl font-serif font-bold text-gray-900 mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-emerald-500 rounded-full"></span>
              {group.category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {group.items.map((item, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex gap-4 hover:shadow-md transition-shadow">
                  <div className="text-4xl flex-shrink-0">{item.icon}</div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

    </main>
  );
}