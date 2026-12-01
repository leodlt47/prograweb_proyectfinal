import { Container, Nav, Navbar as BootstrapNavbar, NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Navbar() {
	return (
		<BootstrapNavbar bg="dark" variant="dark" expand="lg" sticky="top">
			<Container>
				<BootstrapNavbar.Brand as={Link} to="/">
					PixelVault Store
				</BootstrapNavbar.Brand>
				<BootstrapNavbar.Toggle aria-controls="navbarPixelVault" />
				<BootstrapNavbar.Collapse id="navbarPixelVault">
					<Nav className="me-auto">
						<Nav.Link as={Link} to="/">Inicio</Nav.Link>
						<Nav.Link as={Link} to="/biblioteca">Biblioteca</Nav.Link>
						<NavDropdown title="Plataformas" id="dropdown-plataformas">
							<NavDropdown.Item as={Link} to="/plataformas/pc">PC</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/plataformas/playstation">PlayStation</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/plataformas/xbox">Xbox</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/plataformas/nintendo">Nintendo</NavDropdown.Item>
						</NavDropdown>
						<NavDropdown title="Géneros" id="dropdown-generos">
							<NavDropdown.Item as={Link} to="/generos/accion">Acción</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/generos/rpg">RPG</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/generos/deportes">Deportes</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/generos/terror">Terror</NavDropdown.Item>
						</NavDropdown>
						<NavDropdown title="Comunidad" id="dropdown-comunidad">
							<NavDropdown.Item as={Link} to="/comunidad/foro">Foro</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/comunidad/eventos">Eventos</NavDropdown.Item>
							<NavDropdown.Item as={Link} to="/comunidad/accesorios">Accesorios</NavDropdown.Item>
						</NavDropdown>
					</Nav>
					<Nav>
						<Nav.Link as={Link} to="/perfil">Perfil</Nav.Link>
					</Nav>
				</BootstrapNavbar.Collapse>
			</Container>
		</BootstrapNavbar>
	);
}

export default Navbar;
