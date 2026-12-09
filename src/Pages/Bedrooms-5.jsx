import { useState } from "react";
import { Row, Col, Modal } from "react-bootstrap";
import { Helmet } from "react-helmet";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";
import styles from "./Habitacion.module.css";

const dataHabitacion = {
  titulo: "Habitación Quíntuple",
  subtitulo: "Dos ambientes con kitchenette · Capacidad: 5 personas",
  descripcion:
    "Nuestras habitaciones base quíntuple están pensadas para brindar mayor amplitud, privacidad e independencia a familias o grupos. Cuentan con dos ambientes: una habitación matrimonial privada y un segundo espacio con kitchenette, baño privado y tres camas adicionales.",
  whatsappTexto:
    "Hola! Quisiera consultar disponibilidad y tarifas para una Habitación Quíntuple.",
};

const HabitacionQuintuple = () => {
  const images = [
    "1.jpeg",
    "2.jpeg",
    "3.jpeg",
    "4.jpeg",
    "5.jpeg",
    "6.jpeg",
    "7.jpeg",
  ].map((number) => `/img/hab-5/${number}`);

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

  const waUrl = `https://wa.me/5491156536531?text=${encodeURIComponent(
    dataHabitacion.whatsappTexto
  )}`;

  return (
    <div className="container py-4">
      <Helmet>
        <title>Habitaciones Quíntuples - Siguiendo la Luna</title>
        <meta
          name="description"
          content="Habitaciones Quíntuples - Posada de Mar Siguiendo la Luna"
        />
      </Helmet>

      {/* Encabezado */}
      <div className="text-center mb-4">
        <h1 className={styles.tituloHabitacion}>{dataHabitacion.titulo}</h1>
        <p className={styles.subtituloHabitacion}>{dataHabitacion.subtitulo}</p>
      </div>

      {/* Carrusel de 3 fotos verticales en paralelo */}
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
                alt={`${dataHabitacion.titulo} - Foto ${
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

      {/* Indicador de posición */}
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

      {/* Descripción + Botón de consulta */}
      <div className={styles.infoBox}>
        <p className={styles.descripcion}>{dataHabitacion.descripcion}</p>
        <div className="text-center mt-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.btnConsultar}
          >
            Consultar disponibilidad para esta habitación
          </a>
        </div>
      </div>

      {/* Tabla de 4 columnas */}
      <div className={styles.serviciosWrapper}>
        <Row className="g-4 text-center">
          <Col xs={12} sm={6} lg={3}>
            <div className={styles.columnaServicio}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-concierge-bell"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Wi-fi</li>
                <li>Desayuno seco</li>
                <li>Meriendas y minutas</li>
                <li>Limpieza y ropa blanca</li>
              </ul>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={styles.columnaServicio}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-bed"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Kitchenette</li>
                <li>Pava eléctrica</li>
                <li>Heladera</li>
                <li>Tv satelital</li>
              </ul>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={styles.columnaServicio}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-tree"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Parque</li>
                <li>Piscina</li>
                <li>Parrilla</li>
                <li>Juegos de plaza</li>
              </ul>
            </div>
          </Col>

          <Col xs={12} sm={6} lg={3}>
            <div className={styles.columnaServicio}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-users"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Sala de estar</li>
                <li>Microondas</li>
                <li>Cocina de uso común</li>
                <li>Biblioteca y juegos de mesa</li>
              </ul>
            </div>
          </Col>
        </Row>
      </div>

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
    </div>
  );
};

export default HabitacionQuintuple;