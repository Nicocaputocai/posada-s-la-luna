import { Nav, Navbar, Container, NavDropdown } from "react-bootstrap";
import styles from "./Header.module.css";

const Header = () => {
  return (
    <header className={styles.headerWrapper}>
      <Navbar
        collapseOnSelect
        expand="lg"
        variant="dark"
        className={styles.navbarCustom}
      >
        <Container>
          <Navbar.Brand href="/" className={styles.brandBox}>
            <img
              src="/logo3.jpg"
              alt="Logo Posada Siguiendo la Luna"
              className={styles.logoImg}
            />
            <span className={styles.title}>Siguiendo la Luna</span>
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="responsive-navbar-nav" />

          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className={`mx-auto ${styles.navLinks}`}>
              <NavDropdown title="Habitaciones" id="navbarScrollingDropdown">
                <NavDropdown.Item href="/base-doble">Dobles</NavDropdown.Item>
                <NavDropdown.Item href="/base-triple">Triples</NavDropdown.Item>
                <NavDropdown.Item href="/base-cuadruple">
                  Cuádruples
                </NavDropdown.Item>
                <NavDropdown.Item href="/base-quintuple">
                  Quíntuples
                </NavDropdown.Item>
              </NavDropdown>

              <Nav.Link href="/complejo">Complejo</Nav.Link>
              <Nav.Link href="/recomendaciones">Recomendaciones</Nav.Link>
              <Nav.Link href="/nosotros">Nosotros</Nav.Link>
            </Nav>

            <Nav className="align-items-center gap-2">
              <div className="d-flex align-items-center gap-2">
                <Nav.Link
                  href="https://www.instagram.com/slaluna.lucila/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className={styles.socialLink}
                >
                  <i className="fab fa-instagram fa-lg"></i>
                </Nav.Link>

                <Nav.Link
                  href="https://www.facebook.com/Posada-de-mar-siguiendo-la-luna-1416900111952653"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className={styles.socialLink}
                >
                  <i className="fab fa-facebook fa-lg"></i>
                </Nav.Link>
              </div>

              <a
                href="https://wa.me/5491156536531?text=Hola!%20Quisiera%20consultar%20disponibilidad%20en%20la%20posada"
                target="_blank"
                rel="noreferrer"
                className={styles.ctaHeaderBtn}
              >
                Consultar
              </a>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;