import { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import { Helmet } from "react-helmet";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";
import styles from "./Complex.module.css";

const Complex = () => {
  const images = [
    "1.jpg",
    "2.jpg",
    "10.jpeg",
    "11.jpg",
    "12.JPG",
    "13.jpeg",
    "14.jpeg",
    "15.jpeg",
    "16.JPG",
    "17.jpeg",
  ].map((number) => `/img/complex/${number}`);

  const [indiceInicio, setIndiceInicio] = useState(0);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);

  const siguiente = () => {
    setIndiceInicio((prev) => (prev + 1) % images.length);
  };

  const anterior = () => {
    setIndiceInicio((prev) => (prev - 1 + images.length) % images.length);
  };

  const fotosVisibles = [
    images[indiceInicio],
    images[(indiceInicio + 1) % images.length],
    images[(indiceInicio + 2) % images.length],
  ];

  return (
    <>
      <Helmet>
        <title>Complejo - Siguiendo la Luna</title>
        <meta
          name="description"
          content="Fotos e información sobre los espacios comunes, parque y piscina de la Posada de Mar Siguiendo la Luna"
        />
      </Helmet>

      <Container className="py-4">
        {/* Encabezado */}
        <div className="text-center mb-4">
          <h1 className={styles.mainTitle}>El Complejo</h1>
          <p className={styles.mainSubtitle}>
            Espacios comunes, parque y áreas pensadas para compartir y descansar
          </p>
        </div>

        {/* Carrusel de 3 fotos en paralelo */}
        <div className={styles.verticalCarousel}>
          <button
            type="button"
            onClick={anterior}
            className={`${styles.navBtn} ${styles.prevBtn}`}
            aria-label="Foto anterior"
          >
            ‹
          </button>

          <div className={styles.slidesGrid}>
            {fotosVisibles.map((src, idx) => (
              <div
                key={`${indiceInicio}-${idx}`}
                className={`${styles.slideCard} ${
                  idx === 1 ? styles.hideOnMobile : ""
                } ${idx === 2 ? styles.hideOnTablet : ""}`}
                onClick={() => setFotoAmpliada(src)}
              >
                <img
                  src={src}
                  alt={`Complejo Siguiendo la Luna - Foto ${
                    ((indiceInicio + idx) % images.length) + 1
                  }`}
                />
                <span className={styles.zoomHint}>🔍 Ampliar</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={siguiente}
            className={`${styles.navBtn} ${styles.nextBtn}`}
            aria-label="Siguiente foto"
          >
            ›
          </button>
        </div>

        <p className={styles.counterText}>
          Foto {indiceInicio + 1} de {images.length} · Tocá cualquier foto para verla en grande
        </p>

        {/* Modal para ver foto ampliada */}
        <Modal
          show={!!fotoAmpliada}
          onHide={() => setFotoAmpliada(null)}
          centered
          size="lg"
        >
          <Modal.Body className="p-2 bg-dark text-center position-relative">
            <button
              type="button"
              onClick={() => setFotoAmpliada(null)}
              className={styles.closeModalBtn}
            >
              ✕
            </button>
            {fotoAmpliada && (
              <img
                src={fotoAmpliada}
                alt="Vista ampliada"
                style={{ maxHeight: "82vh", maxWidth: "100%", borderRadius: "6px" }}
              />
            )}
          </Modal.Body>
        </Modal>

        {/* Descripción dividida en 2 espacios */}
        <Row className="g-4 mt-2 mb-3">
          <Col xs={12} md={6}>
            <div className={styles.spaceCard}>
              <div className={styles.spaceHeader}>
                <i className={`fas fa-couch ${styles.spaceIcon}`}></i>
                <h3 className={styles.spaceTitle}>Sala de estar y recepción</h3>
              </div>
              <p className={styles.spaceText}>
                Nuestra sala de estar funciona como recepción y punto de encuentro
                entre las habitaciones y el complejo. Es un espacio común cálido
                que cuenta con sectores de trabajo, televisión, mesas, sillones,
                biblioteca y juegos de mesa para disfrutar en cualquier momento del día.
              </p>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className={styles.spaceCard}>
              <div className={styles.spaceHeader}>
                <i className={`fas fa-swimming-pool ${styles.spaceIcon}`}></i>
                <h3 className={styles.spaceTitle}>Parque, piscina y parrillas</h3>
              </div>
              <p className={styles.spaceText}>
                Rodeado de árboles frutales, plantas y flores, el parque es uno de
                los espacios más elegidos por nuestros huéspedes. Cuenta con una
                piscina de medianas dimensiones, multijuegos, mesas y sillas de jardín,
                además de una zona de parrillas con cocina equipada para uso común.
              </p>
            </div>
          </Col>
        </Row>

        <FloatingWhatsApp
          phoneNumber="5491156536531"
          accountName="Posada Siguiendo la Luna"
          avatar={logo}
          statusMessage=""
          chatMessage="Hola 👋🏽 ¿En qué podemos ayudarte?"
          placeholder="Escriba su mensaje"
          darkMode={true}
          allowClickAway={true}
          allowEsc={true}
        />
      </Container>
    </>
  );
};

export default Complex;