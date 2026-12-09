import { Container, Row, Col } from "react-bootstrap";
import { Helmet } from "react-helmet";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";
import styles from "./About.module.css";

const valores = [
  {
    titulo: "Calidez",
    texto: "Cercanía y predisposición permanente para cuando lo necesites.",
  },
  {
    titulo: "Solidaridad",
    texto: "Buscamos el bienestar colectivo ante el privilegio individual.",
  },
  {
    titulo: "Confianza",
    texto:
      "Nuestros colaboradores cuentan con nuestra confianza y la transmiten a cada huésped.",
  },
  {
    titulo: "Originalidad",
    texto:
      "Seguimos adelante con nuestra propuesta, convencidos de ofrecer una experiencia distinta a los alojamientos tradicionales.",
  },
  {
    titulo: "Humanidad",
    texto:
      "Transmitir empatía, cercanía y cuidado para que nuestros visitantes se sientan acompañados y contenidos en lo cotidiano de sus vacaciones.",
  },
];

const About = () => {
  return (
    <>
      <Helmet>
        <title>Nosotros - Siguiendo la Luna</title>
        <meta
          name="description"
          content="Conocé nuestra historia, misión y valores - Posada de Mar Siguiendo la Luna"
        />
      </Helmet>

      <Container className="py-4">
        {/* Encabezado */}
        <div className="text-center mb-4">
          <h1 className={styles.mainTitle}>Nosotros</h1>
          <p className={styles.mainSubtitle}>
            Un proyecto familiar pensado para que te sientas como en casa
          </p>
        </div>

        {/* Bloque principal: Foto familiar + Historia */}
        <Row className="align-items-center g-4 mb-5">
          <Col xs={12} lg={6}>
            <div className={styles.photoFrame}>
              <img
                src="./img/Nosotros.jpg"
                alt="Familia y equipo de Posada Siguiendo la Luna"
                className={styles.familyImg}
              />
            </div>
          </Col>

          <Col xs={12} lg={6}>
            <div className={styles.storyBox}>
              <h3 className={styles.sectionHeading}>Nuestra esencia</h3>
              <p className={styles.bodyText}>
                La posada fue pensada como un gran proyecto familiar donde todos
                colaboramos para que cada persona que nos visite disfrute de sus
                vacaciones en un lugar muy parecido a su propio hogar.
              </p>
              <p className={styles.bodyText}>
                Aquí se mezclan los sonidos de la naturaleza con el aroma de
                tortas y comidas caseras, buscando que al retirarse cada huésped
                se lleve un gran recuerdo nuestro y de{" "}
                <strong>La Lucila del Mar</strong>.
              </p>
            </div>
          </Col>
        </Row>

        {/* Misión y Visión en 2 columnas */}
        <Row className="g-4 mb-4">
          <Col xs={12} md={6}>
            <div className={styles.softCard}>
              <div className={styles.cardHeader}>
                <i className={`fas fa-heart ${styles.cardIcon}`}></i>
                <h3 className={styles.cardTitle}>Misión</h3>
              </div>
              <p className={styles.bodyText}>
                Cuidar a nuestros huéspedes como familiares, acompañándolos a
                disfrutar de la magia de la posada y a descubrir{" "}
                <strong>La Lucila del Mar</strong> hasta adoptarla como propia.
              </p>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className={styles.softCard}>
              <div className={styles.cardHeader}>
                <i className={`fas fa-leaf ${styles.cardIcon}`}></i>
                <h3 className={styles.cardTitle}>Visión</h3>
              </div>
              <p className={styles.bodyText}>
                Cuidar nuestro planeta y fomentar acciones colectivas en favor
                de una sociedad mejor. Año tras año sumamos hábitos sustentables,
                separando residuos para colaborar con el reciclaje e impulsando
                el cuidado del agua y el ahorro de energía.
              </p>
            </div>
          </Col>
        </Row>

        {/* Valores a ancho completo */}
        <Row className="mb-3">
          <Col xs={12}>
            <div className={`${styles.softCard} ${styles.valuesCard}`}>
              <div className={styles.cardHeader}>
                <i className={`fas fa-hands-helping ${styles.cardIcon}`}></i>
                <h3 className={styles.cardTitle}>Nuestros Valores</h3>
              </div>
              <Row xs={1} md={2} className="g-3 mt-1">
                {valores.map((val, idx) => (
                  <Col key={idx}>
                    <div className={styles.valueItem}>
                      <span className={styles.valueDot}>•</span>
                      <p className={`${styles.bodyText} mb-0`}>
                        <strong className={styles.valueName}>{val.titulo}:</strong>{" "}
                        {val.texto}
                      </p>
                    </div>
                  </Col>
                ))}
              </Row>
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

export default About;