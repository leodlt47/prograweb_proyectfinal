import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from 'react-router-dom';

function AppNavbar() {
  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          🎮 PixelVault Store
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="game-store-nav" />

        <Navbar.Collapse id="game-store-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/biblioteca">Biblioteca</Nav.Link>

            <NavDropdown title="Plataformas" id="nav-plataformas">
              <NavDropdown.Item as={Link} to="/plataformas/pc">PC</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/plataformas/playstation">PlayStation</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/plataformas/xbox">Xbox</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/plataformas/nintendo">Nintendo</NavDropdown.Item>
            </NavDropdown>

            <NavDropdown title="Géneros" id="nav-generos">
              <NavDropdown.Item as={Link} to="/generos/accion">Acción</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/generos/rpg">RPG</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/generos/deportes">Deportes</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/generos/terror">Terror</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/accesorios">Accesorios</Nav.Link>

            <NavDropdown title="Comunidad" id="nav-comunidad">
              <NavDropdown.Item as={Link} to="/comunidad/foro">Foro</NavDropdown.Item>
              <NavDropdown.Item as={Link} to="/comunidad/eventos">Eventos</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link as={Link} to="/perfil">Perfil</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;