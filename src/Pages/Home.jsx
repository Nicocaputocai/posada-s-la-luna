import { Carousel, Card, Row, Col, Button } from "react-bootstrap";
import { Helmet } from "react-helmet";
import styles from "./Home.module.css";
import FloatingWhatsApp from "react-floating-whatsapp";
import logo from "./assets/logo3.jpg";

const habitaciones = [
  {
    titulo: "Habitaciones Dobles",
    subtitulo: "Ideal parejas · Base doble",
    ruta: "/base-doble",
    imagen: "./img/Habitacion-2p.JPG",
  },
  {
    titulo: "Habitaciones Triples",
    subtitulo: "Confort y amplitud · Base triple",
    ruta: "/base-triple",
    imagen: "./img/hab-3/2.JPG",
  },
  {
    titulo: "Habitaciones Cuádruples",
    subtitulo: "Pensadas para familias · 4 personas",
    ruta: "/base-cuadruple",
    imagen: "./img/Habitacion-4p.JPG",
  },
  {
    titulo: "Habitaciones Quíntuples",
    subtitulo: "Dos ambientes con kitchenette · 5 personas",
    ruta: "/base-quintuple", // Ajustá esta ruta a la que uses en tu App.js
    imagen: "./img/Habitacion-5p.jpeg", // Reemplazá por la ruta de tu foto nueva
  },
];
const slides = [
  {
    imagen: "./img/Frente.jpeg",
    alt: "Frente de la Posada Siguiendo la Luna",
    titulo: "Vení a vivir la experiencia Siguiendo la Luna",
    subtitulo: "Posada de mar en el corazón de El Pinar, La Lucila del Mar",
    botonTexto: "Ver habitaciones",
    botonLink: "#habitaciones",
  },
  {
    imagen: "./img/parque.jpeg",
    alt: "Parque y espacios verdes de la posada",
    titulo: "Naturaleza, calma y calidez familiar",
    subtitulo: "Rodeados de bosque y a pasos de las playas más tranquilas",
    botonTexto: "Conocé el complejo",
    botonLink: "/complejo",
  },
  {
    imagen: "./img/amanecer muelle.jpg",
    alt: "Amanecer en el muelle de La Lucila del Mar",
    titulo: "Tu descanso frente al mar desde 2012",
    subtitulo: "Atención personalizada las 24 hs para que te sientas como en casa",
    botonTexto: "Consultar disponibilidad",
    botonLink: "https://wa.me/5491156536531?text=Hola!%20Quisiera%20consultar%20disponibilidad%20en%20la%20posada",
  },
];

const Home = () => {
  return (
    <div className="container py-4">
      <Helmet>
        <title>Home - Siguiendo la Luna | Posada de Mar</title>
        <meta
          name="description"
          content="Posada de Mar Siguiendo la Luna en El Pinar, La Lucila del Mar. Calidez familiar a pasos del bosque y la playa."
        />
      </Helmet>

      <section className={styles.polaroidSection}>
  <div className="text-center mb-4">
    <h1 className={styles.polaroidHeading}>
      Vení a vivir la experiencia Siguiendo la Luna
    </h1>
    <p className={styles.polaroidSub}>
      Un lugar pensado para desconectar entre el bosque y la playa
    </p>
  </div>

  <div className={styles.polaroidTrack}>
    <div className={styles.polaroidCard}>
      <img src="./img/Frente.jpeg" alt="Frente de la Posada" />
      <p>Nuestra casa desde 2012</p>
    </div>

    <div className={`${styles.polaroidCard} ${styles.polaroidCenter}`}>
      <img src="./img/parque.jpeg" alt="Parque y descanso" />
      <p>Tardes de relax en el parque</p>
    </div>

    <div className={styles.polaroidCard}>
      <img src="./img/amanecer muelle.jpg" alt="Amanecer en el muelle" />
      <p>Amaneceres en La Lucila</p>
    </div>
  </div>
</section>

      {/* Sección La Posada */}
      <section className="my-5 px-md-4">
        <h2 className={styles.h2}>La Posada</h2>
        <div className={styles.textoPosada}>
          <p>
            Situada en el barrio residencial El Pinar de La Lucila del Mar,
            podrás disfrutar de caminatas por el bosque acompañado del canto de
            pájaros hasta llegar a nuestras amplias playas que conservan sus
            tradicionales postales familiares.
          </p>
          <p>
            Nuestro proyecto tuvo como principal objetivo hacer sentir a nuestros
            huéspedes como en su propia casa, atendiendo con calidez y estando
            presentes las 24 horas, lo que nos permitió a lo largo de los años
            nutrirnos de diversas culturas y experiencias. Es difícil de
            explicar en palabras: no quisimos ser un hotel ni un hostel, tampoco
            un complejo de departamentos o un apart; desde 2012 quisimos ser{" "}
            <strong>Posada de Mar Siguiendo la Luna</strong>.
          </p>
          <p className={styles.fraseCierre}>Vení a descubrirnos.</p>
        </div>
      </section>

      <h2 className={styles.h2} id="habitaciones">
  Nuestras Habitaciones
</h2>

<Row xs={1} md={2} className="g-4 mt-2 justify-content-center" style={{ maxWidth: "960px", margin: "0 auto" }}>
  {habitaciones.map((hab, index) => (
    <Col key={index}>
      <Card className={`h-100 ${styles.roomCard}`}>
        <a href={hab.ruta} className={styles.cardLink}>
          <div className={styles.imgWrapper}>
            <Card.Img
              variant="top"
              src={hab.imagen}
              alt={hab.titulo}
              className={styles.roomImg}
            />
          </div>
          <Card.Body className="text-center d-flex flex-column justify-content-center py-3">
            <Card.Title className={styles.cardTitle}>
              {hab.titulo}
            </Card.Title>
            <small className={styles.cardSubtitle}>{hab.subtitulo}</small>
          </Card.Body>
        </a>
      </Card>
    </Col>
  ))}
</Row>

      <FloatingWhatsApp
        phoneNumber="5491156536531"
        accountName="Posada Siguiendo la Luna"
        avatar={logo}
        statusMessage="Responde a la brevedad"
        chatMessage="Hola 👋🏽 ¿En qué podemos ayudarte?"
        placeholder="Escriba su mensaje"
        darkMode={true}
        allowClickAway={true}
        allowEsc={true}
      />
    </div>
  );
};

export default Home;