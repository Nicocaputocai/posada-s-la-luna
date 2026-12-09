import { useState } from "react";
import { Row, Col, Modal } from "react-bootstrap";
import { Helmet } from "react-helmet";
import styles from "./Habitacion.module.css";

const dataHabitacion = {
  titulo: "Habitación Doble",
  subtitulo: "Ideal para parejas o amigos · Capacidad: 2 personas",
  descripcion:
    "Nuestras habitaciones base doble están pensadas para brindarte independencia y comodidad durante tu estadía. Cuentan con baño privado y equipamiento tipo monoambiente, con la posibilidad de armarse con cama matrimonial o dos camas individuales según lo que necesites.",
  whatsappTexto:
    "Hola! Quisiera consultar disponibilidad y tarifas para una Habitación Doble.",
  enHabitacion: [
    "Baño privado",
    "Cama matrimonial o camas individuales",
    "Heladera bajo mesada",
    "Pava eléctrica",
    "Utensilios de cocina",
    "TV satelital",
    "Ventilador de techo",
    "Ropa blanca y servicio de limpieza",
  ],
  enPosada: [
    "Desayuno seco incluido",
    "Wi-Fi en todo el complejo",
    "Piscina y solárium",
    "Amplio parque con juegos de plaza",
    "Parrillas",
    "Cocina de uso común y microondas",
    "Sala de estar, biblioteca y juegos de mesa",
    "Servicio de meriendas y minutas",
  ],
};

const HabitacionDoble = () => {
  const images = [
    "1.jpeg",
    "2.jpeg",
    "3.jpeg",
    "4.jpeg",
    "5.JPG",
    "6.JPG",
    "7.JPG",
    "8.JPG",
    "9.jpeg",
    "10.JPG",
    "11.jpeg",
    "12.JPG",
  ].map((number) => `/img/hab-2/${number}`);

  const [indiceInicio, setIndiceInicio] = useState(0);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);

  const siguiente = () => {
    setIndiceInicio((prev) => (prev + 1) % images.length);
  };

  const anterior = () => {
    setIndiceInicio((prev) => (prev - 1 + images.length) % images.length);
  };

  // Obtiene 3 fotos consecutivas de forma circular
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
        <title>{dataHabitacion.titulo} - Siguiendo la Luna</title>
      </Helmet>

      {/* Encabezado */}
      <div className="text-center mb-4">
        <h1 className={styles.tituloHabitacion}>{dataHabitacion.titulo}</h1>
        <p className={styles.subtituloHabitacion}>{dataHabitacion.subtitulo}</p>
      </div>

      {/* Carrusel de 3 fotos verticales en paralelo */}
      <div className={styles.verticalCarousel}>
        <button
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

      {/* Tabla de 4 columnas como la original */}
<div className={styles.serviciosWrapper}>
  <Row className="g-4 text-center">
    {/* Columna 1: Servicios generales */}
    <Col xs={12} sm={6} lg={3}>
      <div className={styles.columnaServicio}>
        <div className={styles.iconoServicio}>
          <i className="fas fa-concierge-bell"></i> {/* O el componente de ícono que ya usabas */}
        </div>
        <ul className={styles.listaTabla}>
          <li>Wi-fi</li>
          <li>Desayuno seco</li>
          <li>Meriendas y minutas</li>
          <li>Limpieza y ropa blanca</li>
        </ul>
      </div>
    </Col>

    {/* Columna 2: Equipamiento en habitación */}
    <Col xs={12} sm={6} lg={3}>
      <div className={styles.columnaServicio}>
        <div className={styles.iconoServicio}>
          <i className="fas fa-bed"></i>
        </div>
        <ul className={styles.listaTabla}>
          <li>Pava eléctrica</li>
          <li>Heladera</li>
          <li>Utensilios de cocina</li>
          <li>Tv satelital</li>
        </ul>
      </div>
    </Col>

    {/* Columna 3: Exterior y parque */}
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

    {/* Columna 4: Espacios comunes */}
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
    </div>
  );
};

export default HabitacionDoble;