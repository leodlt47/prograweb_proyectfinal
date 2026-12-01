import { Container, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Footer() {
	return (
		<footer className="bg-dark text-light mt-5 py-4">
			<Container>
				<Row className="gy-3">
					<Col md={6}>
						<h5>PixelVault Store</h5>
						<p className="mb-0">
							Tu espacio para descubrir videojuegos, plataformas y accesorios.
						</p>
					</Col>
					<Col md={3}>
						<h6>Explorar</h6>
						<ul className="list-unstyled">
							<li><Link className="text-light text-decoration-none" to="/">Inicio</Link></li>
							<li><Link className="text-light text-decoration-none" to="/biblioteca">Biblioteca</Link></li>
							<li><Link className="text-light text-decoration-none" to="/plataformas/pc">Juegos de PC</Link></li>
						</ul>
					</Col>
					<Col md={3}>
						<h6>Comunidad</h6>
						<ul className="list-unstyled">
							<li><Link className="text-light text-decoration-none" to="/comunidad/foro">Foro</Link></li>
							<li><Link className="text-light text-decoration-none" to="/comunidad/eventos">Eventos</Link></li>
							<li><Link className="text-light text-decoration-none" to="/comunidad/accesorios">Accesorios</Link></li>
						</ul>
					</Col>
				</Row>
				<hr className="border-secondary" />
				<p className="text-center mb-0">
					© 2026 PixelVault Store. Todos los derechos reservados.
				</p>
			</Container>
		</footer>
	);
}

export default Footer;
