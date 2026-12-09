import { useState } from "react";
import { Container, Row, Col, Modal } from "react-bootstrap";
import { Helmet } from "react-helmet";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";
import styles from "./Habitacion.module.css";

const dataHabitacion = {
  titulo: "Habitaciones Cuádruples",
  subtitulo: "Ideales para familias o grupos · Capacidad: 4 personas",
  descripcion:
    "Contamos con dos habitaciones en planta baja con cama matrimonial más dos camas tipo nido, y cuatro en planta alta con cama matrimonial más dos camas tipo cucheta. Algunas poseen balcón tipo deck o terraza con mesas y sillas para disfrutar de los desayunos o meriendas al aire libre.",
  whatsappTexto:
    "Hola! Quisiera consultar disponibilidad y tarifas para una Habitación Cuádruple.",
};

const Bedrooms4 = () => {
  const images = [
    "1.JPG",
    "2.JPG",
    "3.jpeg",
    "4.jpeg",
    "5.jpeg",
    "6.JPG",
    "7.jpeg",
    "8.jpeg",
    "9.jpeg",
    "10.JPG",
    "11.JPG",
    "12.JPG",
  ].map((number) => `/img/hab-4/${number}`);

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
    <>
      <Helmet>
        <title>Habitaciones Cuádruples - Siguiendo la Luna</title>
        <meta
          name="description"
          content="Habitaciones Cuádruples - Posada de Mar Siguiendo la Luna"
        />
      </Helmet>

      <Container className="py-4">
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

        <p className={styles.counterText}>
          Foto {indiceInicio + 1} de {images.length} · Tocá cualquier foto para verla en grande
        </p>

        {/* Modal para ampliar foto */}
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

        {/* 4 columnas limpias sin líneas ni fondo blanco */}
        <div className={styles.serviciosWrapper}>
          <Row className="g-4 text-center">
            <Col xs={12} sm={6} lg={3}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-concierge-bell"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Wi-fi</li>
                <li>Desayuno seco</li>
                <li>Limpieza</li>
                <li>Ropa blanca</li>
              </ul>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-bed"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Pava eléctrica</li>
                <li>Heladera</li>
                <li>Utensilios de cocina</li>
                <li>Tv satelital</li>
              </ul>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-tree"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Parque</li>
                <li>Piscina</li>
                <li>Parrilla</li>
                <li>Juegos de plaza</li>
              </ul>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div className={styles.iconoServicio}>
                <i className="fas fa-users"></i>
              </div>
              <ul className={styles.listaTabla}>
                <li>Sala de estar</li>
                <li>Microondas</li>
                <li>Cocina de uso común</li>
                <li>Biblioteca y juegos de mesa</li>
              </ul>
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
      </Container>
    </>
  );
};

export default Bedrooms4;