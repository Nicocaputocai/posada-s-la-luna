import React from 'react';
import { Seo } from '../Components/Seo.jsx'; // Inyectamos el SEO
import { Hero } from '../Components/Hero.jsx';
import { Rooms } from '../Components/Rooms/Rooms.jsx';
import { About } from '../Components/About/About.jsx';

export default function Home() {
  return (
    <main>
      <Seo 
        title="Inicio" 
        description="Alojamiento tipo posada en El Pinar de La Lucila del Mar. Habitaciones equipadas, parque y cercanía al mar para tu descanso." 
      />
      <Hero />
      <Rooms />
      <About />
    </main>
  );
}