import React from 'react';
import { Helmet } from 'react-helmet-async';

export const Seo = ({ title, description }) => {
  const siteName = "Posada Siguiendo la Luna";
  const fullTitle = `${title} | ${siteName}`;

  return (
    <Helmet>
      {/* Título de la pestaña y de Google */}
      <title>{fullTitle}</title>
      
      {/* Descripción para el fragmento de Google */}
      <meta name="description" content={description} />
      
      {/* Etiquetas para compartir en WhatsApp, Facebook, etc. (Open Graph) */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
    </Helmet>
  );
};