import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const JUEGOS = [
	{
		id: 1,
		nombre: 'Red Dead Redemption 2',
		genero: 'Acción / Aventura',
		plataforma: 'PC',
		precio: 59.99,
		descripcion: 'Una aventura de mundo abierto ambientada en el Salvaje Oeste. Acompaña a Arthur Morgan y a la banda de Van der Linde en una historia llena de acción y decisiones.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/header.jpg'
	},
	{
		id: 2,
		nombre: 'Cyberpunk 2077',
		genero: 'RPG',
		plataforma: 'PC',
		precio: 49.99,
		descripcion: 'Explora Night City, una enorme ciudad futurista donde las decisiones, los implantes tecnológicos y los combates determinan tu historia.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1091500/header.jpg'
	},
	{
		id: 3,
		nombre: 'The Witcher 3: Wild Hunt',
		genero: 'RPG / Aventura',
		plataforma: 'PC',
		precio: 39.99,
		descripcion: 'Conviértete en Geralt de Rivia, un cazador de monstruos que busca a Ciri mientras explora un enorme mundo lleno de misiones y criaturas.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/292030/header.jpg'
	},
	{
		id: 4,
		nombre: 'Left 4 Dead 2',
		genero: 'Terror / Cooperativo',
		plataforma: 'PC',
		precio: 9.99,
		descripcion: 'Sobrevive a hordas de zombis junto a tus amigos en una experiencia cooperativa llena de acción y tensión.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/550/header.jpg'
	},
	{
		id: 5,
		nombre: 'DOOM Eternal',
		genero: 'Acción / Shooter',
		plataforma: 'PC',
		precio: 29.99,
		descripcion: 'Enfréntate a las fuerzas del infierno con un arsenal de armas y combates rápidos en una campaña intensa.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/782330/header.jpg'
	},
	{
		id: 6,
		nombre: 'Hogwarts Legacy',
		genero: 'RPG / Aventura',
		plataforma: 'PC',
		precio: 49.99,
		descripcion: 'Descubre el mundo mágico de Hogwarts, aprende hechizos, explora lugares secretos y construye tu propia aventura.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/990080/header.jpg'
	}
];

function Inicio() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

	return (
		<div className="pagina-inicio">
			<section className="inicio-banner">
				<Container>
					<Badge bg="danger" className="mb-3">PIXELVAULT STORE</Badge>
					<h1>JUEGA SIN LÍMITES</h1>
					<p>Descubre nuevos mundos, encuentra tus juegos favoritos y vive cada partida.</p>
					<Button as={Link} to="/biblioteca" variant="danger" size="lg">
						Explorar biblioteca
					</Button>
				</Container>
			</section>

			<Container className="py-5">
				<div className="seccion-titulo">
					<h2>JUEGOS DESTACADOS</h2>
					<p>Descubre algunos de los títulos disponibles en nuestra tienda.</p>
				</div>

				<Row className="g-4">
					{JUEGOS.map((juego) => (
						<Col key={juego.id} xs={12} sm={6} lg={4}>
							<Card className="tarjeta-juego h-100">
								<Card.Img
									variant="top"
									src={juego.imagen}
									alt={juego.nombre}
								/>
								<Card.Body className="d-flex flex-column">
									<Badge bg="danger" className="align-self-start mb-2">
										{juego.genero}
									</Badge>
									<Card.Title>{juego.nombre}</Card.Title>
									<Card.Text className="texto-plataforma">
										Plataforma: {juego.plataforma}
									</Card.Text>
									<div className="mt-auto">
										<h4 className="precio-juego">${juego.precio.toFixed(2)}</h4>
										<Button
											variant="outline-danger"
											className="w-100"
											onClick={() => setJuegoSeleccionado(juego)}
										>
											Ver detalles
										</Button>
									</div>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>

				<div className="text-center mt-5">
					<h3>¿Buscas algo diferente?</h3>
					<p>Explora nuestro catálogo y encuentra tu próximo juego favorito.</p>
					<Button as={Link} to="/plataformas/pc" variant="danger">
						Ver catálogo
					</Button>
				</div>
			</Container>

			<Modal
				show={juegoSeleccionado !== null}
				onHide={() => setJuegoSeleccionado(null)}
				centered
				contentClassName="modal-juego"
			>
				{juegoSeleccionado && (
					<>
						<Modal.Header closeButton closeVariant="white">
							<Modal.Title>{juegoSeleccionado.nombre}</Modal.Title>
						</Modal.Header>
						<Modal.Body>
							<img
								src={juegoSeleccionado.imagen}
								alt={juegoSeleccionado.nombre}
								className="w-100 mb-3"
							/>
							<Badge bg="danger">{juegoSeleccionado.genero}</Badge>
							<p className="mt-3">{juegoSeleccionado.descripcion}</p>
							<p><strong>Plataforma:</strong> {juegoSeleccionado.plataforma}</p>
							<h3 className="precio-juego">${juegoSeleccionado.precio.toFixed(2)}</h3>
						</Modal.Body>
						<Modal.Footer>
							<Button variant="secondary" onClick={() => setJuegoSeleccionado(null)}>
								Cerrar
							</Button>
							<Button variant="danger" onClick={() => setJuegoSeleccionado(null)}>
								Volver a la tienda
							</Button>
						</Modal.Footer>
					</>
				)}
			</Modal>
		</div>
	);
}

export default Inicio;
