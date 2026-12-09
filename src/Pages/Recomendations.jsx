import { Container, Row, Col } from "react-bootstrap";
import { Helmet } from "react-helmet";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";
import styles from "./Recomendations.module.css";

const recomendacionesData = [
  {
    titulo: "Playa",
    distancia: "A 700 metros",
    icono: "fas fa-umbrella-beach",
    texto:
      "A setecientos metros de la posada podrás disfrutar de amplias playas caracterizadas por su ambiente familiar, balnearios con todos los servicios y una zona de bajada náutica.",
  },
  {
    titulo: "Pinar",
    distancia: "Entorno inmediato",
    icono: "fas fa-tree",
    texto:
      "Estamos dentro de un hermoso pinar ideal para hacer caminatas, running y descubrir diversas especies de aves y animales autóctonos en plena tranquilidad.",
  },
  {
    titulo: "Terminal de Micros",
    distancia: "A 8 cuadras",
    icono: "fas fa-bus",
    texto:
      "A ocho cuadras se encuentra nuestra plaza y frente a ella está ubicada la terminal de micros, que recibe a todas las empresas de transporte que recorren el corredor atlántico bonaerense.",
  },
  {
    titulo: "Centro Comercial",
    distancia: "A 10 cuadras",
    icono: "fas fa-store",
    texto:
      "Estamos ubicados a diez cuadras del centro comercial de La Lucila del Mar, que cuenta con supermercados, restaurantes, bares, confiterías y locales de todos los rubros.",
  },
  {
    titulo: "Muelle de Pescadores",
    distancia: "A 10 cuadras",
    icono: "fas fa-fish",
    texto:
      "A diez cuadras se encuentra el muelle para los amantes de la pesca. Construido en 1954, es uno de los más antiguos de la costa con 100 metros de largo y una estructura de madera única para visitar.",
  },
  {
    titulo: "Alquiler de Caballos y Bicicletas",
    distancia: "A pocas cuadras",
    icono: "fas fa-bicycle",
    texto:
      "Muy cerquita de la posada podés encontrar puntos de alquiler de caballos para vivir la experiencia de una cabalgata nocturna o al amanecer, además de locales de alquiler de bicicletas.",
  },
];

const Recomendations = () => {
  return (
    <Container className="py-4">
      <Helmet>
        <title>Recomendaciones - Siguiendo la Luna</title>
        <meta
          name="description"
          content="Recomendaciones turísticas y puntos de interés cercanos a la Posada de Mar Siguiendo la Luna en La Lucila del Mar."
        />
      </Helmet>

      {/* Encabezado */}
      <div className="text-center mb-4">
        <h1 className={styles.mainTitle}>Recomendaciones</h1>
        <p className={styles.mainSubtitle}>
          Lugares, paseos y rincones históricos para descubrir cerca de la posada
        </p>
      </div>

      {/* Grilla de puntos cercanos (2 columnas) */}
      <Row xs={1} md={2} className="g-4">
        {recomendacionesData.map((item, idx) => (
          <Col key={idx}>
            <div className={styles.recCard}>
              <div className={styles.recHeader}>
                <div className={styles.recTitleGroup}>
                  <i className={`${item.icono} ${styles.recIcon}`}></i>
                  <h3 className={styles.recTitle}>{item.titulo}</h3>
                </div>
                <span className={styles.distanceBadge}>{item.distancia}</span>
              </div>
              <p className={styles.recText}>{item.texto}</p>
            </div>
          </Col>
        ))}
      </Row>

      {/* Tarjeta destacada ancho completo para Lugares Históricos */}
      <Row className="mt-0 mb-4">
        <Col xs={12} className="mt-4">
          <div className={`${styles.recCard} ${styles.historicCard}`}>
            <div className={styles.recHeader}>
              <div className={styles.recTitleGroup}>
                <i className={`fas fa-landmark ${styles.recIcon}`}></i>
                <h3 className={styles.recTitle}>Lugares Históricos</h3>
              </div>
              <span className={styles.distanceBadge}>Paseos culturales</span>
            </div>
            <p className={styles.recText}>
              En la zona podés descubrir una construcción antigua que los pobladores
              llaman <strong>"El Castillo"</strong>, propiedad de la familia Duhau,
              quienes en 1934 construyeron una lujosa residencia frente al mar.
            </p>
            <p className={`${styles.recText} mb-0`}>
              Además, en la localidad vecina de <strong>Costa Azul</strong> se
              encuentran los restos de una embarcación llamada{" "}
              <strong>"Mar del Sur"</strong> que encalló en 1924; durante la
              bajamar aún pueden observarse los restos de su caldera como testigo de
              los antiguos naufragios de la costa bonaerense.
            </p>
          </div>
        </Col>
      </Row>

      {/* Mapa interactivo */}
      <section className="mt-5 mb-3">
        <div className="text-center mb-3">
          <h3 className={styles.mapTitle}>Mapa de recorridos y puntos de interés</h3>
          <p className={styles.mapSubtitle}>
            Explorá las ubicaciones marcadas desde la posada hasta la playa, el centro y los paseos
          </p>
        </div>
        <div className={styles.mapWrapper}>
          <iframe
            src="https://www.google.com/maps/d/u/2/embed?mid=1ZkXcaDvb_3PGNdxOQnkeDcUTe334wDc&ehbc=2E312F"
            loading="lazy"
            title="Mapa de recomendaciones Siguiendo la Luna"
            height="480"
            width="100%"
            style={{ border: 0, display: "block" }}
          />
        </div>
      </section>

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
  );
};

export default Recomendations;