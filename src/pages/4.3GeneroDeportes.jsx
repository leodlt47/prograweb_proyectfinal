import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_DEPORTES = [
	{
		id: 1,
		nombre: 'EA Sports FC 26',
		estudio: 'EA Sports',
		deporte: 'Fútbol',
		modos: 'Carrera · Ultimate · 1v1 Local',
		precio: 69.99,
		imagen: 'https://i.pinimg.com/736x/a0/83/cf/a083cf53dc00c9b3333c5c52503c04bf.jpg',
		descripcion: 'Disfruta del fútbol con equipos, jugadores y competiciones. Incluye modos como Carrera, Ultimate Team y partidos locales.'
	},
	{
		id: 2,
		nombre: 'NBA 2K26',
		estudio: 'Visual Concepts',
		deporte: 'Baloncesto',
		modos: 'Mi Carrera · Parque · Liga',
		precio: 69.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUt1gWMKeQpo_OWWneLQqU1ZlS-i2KmlSek3_HVF_gcDahzQv4auyxt-oM&s=10',
		descripcion: 'Vive la experiencia del baloncesto con partidos, equipos y jugadores. Compite en Mi Carrera, Parque y otros modos.'
	},
	{
		id: 3,
		nombre: 'F1 25',
		estudio: 'Codemasters',
		deporte: 'Automovilismo',
		modos: 'Campeonato · Contrarreloj · Multijugador',
		precio: 59.99,
		imagen: 'https://i.ytimg.com/vi_webp/nPjl7CNtXwo/maxresdefault.webp',
		descripcion: 'Compite en la temporada de Fórmula 1, conduce monoplazas y participa en campeonatos, contrarrelojes y carreras multijugador.'
	},
	{
		id: 4,
		nombre: 'TopSpin 2K25',
		estudio: 'Hangar 13',
		deporte: 'Tenis',
		modos: 'Grand Slam · Exhibición · Online',
		precio: 49.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrn8-XC31lBWvDp1R23NF5Bglftf3Iu0VyYJOPRByWtg&s=10',
		descripcion: 'Disfruta del tenis profesional, participa en torneos importantes y demuestra tus habilidades en partidas individuales y online.'
	}
];

function GeneroDeportes() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	return (
		<Container className="py-4">
			<div className="encabezado-plataforma mb-4">
				<h2 className="text-success fw-bold">Juegos de Deportes</h2>
				<p className="text-secondary">
					Disfruta de competiciones, torneos y experiencias deportivas en diferentes disciplinas.
				</p>
				<Badge bg="secondary">{JUEGOS_DEPORTES.length} juegos disponibles</Badge>
			</div>

			<Row className="g-4">
				{JUEGOS_DEPORTES.map((juego) => (
					<Col key={juego.id} xs={12} sm={6} lg={4}>
						<Card className="tarjeta-juego h-100">
							<Card.Img
								variant="top"
								src={juego.imagen}
								alt={juego.nombre}
								className="imagen-juego"
							/>
							<Card.Body className="d-flex flex-column">
								<div className="d-flex justify-content-between align-items-center mb-2">
									<Badge bg="success">{juego.deporte}</Badge>
									<small className="text-secondary">{juego.estudio}</small>
								</div>

								<Card.Title>{juego.nombre}</Card.Title>
								<Card.Text className="text-secondary">
									{juego.modos}
								</Card.Text>

								<div className="mt-auto">
									<h5 className="precio-juego text-success">
										${juego.precio.toFixed(2)}
									</h5>

									<div className="d-grid gap-2">
										<Button
											variant="outline-success"
											onClick={() => setJuegoSeleccionado(juego)}
										>
											Ver detalles
										</Button>
										<Button
											variant="success"
											onClick={() => agregarAlCarrito(juego, 'Deportes')}
										>
											Añadir al carrito
										</Button>
									</div>
								</div>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>

			<Modal
				show={juegoSeleccionado !== null}
				onHide={() => setJuegoSeleccionado(null)}
				centered
				contentClassName="modal-juego"
			>
				{juegoSeleccionado && (
					<>
						<Modal.Header closeButton>
							<Modal.Title>{juegoSeleccionado.nombre}</Modal.Title>
						</Modal.Header>
						<Modal.Body>
							<img
								src={juegoSeleccionado.imagen}
								alt={juegoSeleccionado.nombre}
								className="w-100 rounded mb-3"
							/>
							<Badge bg="success" className="mb-3">
								{juegoSeleccionado.deporte}
							</Badge>
							<p>{juegoSeleccionado.descripcion}</p>
							<p><strong>Estudio:</strong> {juegoSeleccionado.estudio}</p>
							<p><strong>Modos:</strong> {juegoSeleccionado.modos}</p>
							<h5 className="text-success">
								Precio: ${juegoSeleccionado.precio.toFixed(2)}
							</h5>
						</Modal.Body>
						<Modal.Footer>
							<Button
								variant="secondary"
								onClick={() => setJuegoSeleccionado(null)}
							>
								Cerrar
							</Button>
							<Button
								variant="success"
								onClick={() => {
									agregarAlCarrito(juegoSeleccionado, 'Deportes');
									setJuegoSeleccionado(null);
								}}
							>
								Añadir al carrito
							</Button>
						</Modal.Footer>
					</>
				)}
			</Modal>
		</Container>
	);
}

export default GeneroDeportes;
