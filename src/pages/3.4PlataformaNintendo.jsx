
import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_NINTENDO = [
	{
		id: 1,
		nombre: 'Super Mario Bros. Wonder',
		genero: 'Plataformas',
		jugadores: '1 - 4 jugadores',
		estilo: 'Modo TV / Portátil / Semiportátil',
		precio: 59.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUZBNuHN28zowgTdW_9XzFfDbxOA3AxMALHt5kI4q9Z8HqM0vhBm3lXYA&s=10',
		descripcion: 'Acompaña a Mario y sus amigos en una aventura de plataformas llena de sorpresas, transformaciones y nuevos desafíos.'
	},
	{
		id: 2,
		nombre: 'Metroid Prime Remastered',
		genero: 'Acción / Aventura',
		jugadores: '1 jugador',
		estilo: '60 FPS · Controles de movimiento',
		precio: 39.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZUoLFroqm4Yfzz5crGFxg3REX8-atdKJWH-aQ9pQFMBWQoDT98PYZf6o&s=10',
		descripcion: 'Explora el misterioso planeta Tallon IV como Samus Aran en una aventura de exploración, combate y ciencia ficción.'
	},
	{
		id: 3,
		nombre: 'Animal Crossing: New Horizons',
		genero: 'Simulación',
		jugadores: '1 - 8 jugadores',
		estilo: 'Multijugador local y en línea',
		precio: 59.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpR916CzO3MgsCFVn5SICENQdubBE4u9CPX0-P1LGX1lkSOz2Z7MtOpG0&s=10',
		descripcion: 'Construye y personaliza tu propia isla, conoce a sus habitantes, pesca, decora y disfruta de una vida tranquila.'
	},
	{
		id: 4,
		nombre: 'Splatoon 3',
		genero: 'Acción / Shooter',
		jugadores: '1 - 8 jugadores',
		estilo: 'Batallas territoriales 4v4',
		precio: 59.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBkun2TiMg4qAmOmkbW55oUbCoIsmY3rZ2jdCaJ-8py-vshLupQnjw1bQ&s=10',
		descripcion: 'Participa en combates de tinta, personaliza tu personaje y compite en diferentes modos multijugador.'
	},
	{
		id: 5,
		nombre: 'Super Smash Bros. Ultimate',
		genero: 'Lucha',
		jugadores: '1 - 8 jugadores',
		estilo: 'Multijugador local y en línea',
		precio: 59.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3axCplfA3dGjXi5tHjb7wRqvwLDj75yYgyWOgN190JsJoLBQ1NT49D3M&s=10',
		descripcion: 'Enfréntate a personajes de diferentes franquicias de videojuegos en combates llenos de acción.'
	}
];

function PlataformaNintendo() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'Nintendo');
	};

	return (
		<Container className="mt-4 mb-5">
			<div className="p-4 rounded mb-4 encabezado-plataforma">
				<h1 className="fw-bold mb-2">Nintendo Switch</h1>
				<p className="mb-0">
					Disfruta de grandes aventuras, clásicos de Nintendo y experiencias multijugador.
				</p>
				<Badge bg="danger" className="mt-3">
					{JUEGOS_NINTENDO.length} juegos disponibles
				</Badge>
			</div>

			<Row className="g-4">
				{JUEGOS_NINTENDO.map((juego) => (
					<Col key={juego.id} xs={12} sm={6} md={4} lg={3}>
						<Card className="h-100 tarjeta-juego">
							<Card.Img
								variant="top"
								src={juego.imagen}
								alt={juego.nombre}
								className="imagen-juego"
							/>
							<Card.Body className="d-flex flex-column">
								<Badge bg="danger" className="align-self-start mb-2">
									Nintendo
								</Badge>
								<Card.Title>{juego.nombre}</Card.Title>
								<Card.Text className="text-secondary small">
									{juego.genero}
								</Card.Text>
								<Card.Text className="small">
									{juego.jugadores}
								</Card.Text>
								<div className="mt-auto">
									<h5 className="precio-juego">${juego.precio.toFixed(2)}</h5>
									<div className="d-grid gap-2">
										<Button variant="outline-light" onClick={() => setJuegoSeleccionado(juego)}>
											Ver detalles
										</Button>
										<Button variant="danger" onClick={() => agregarJuego(juego)}>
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
				show={!!juegoSeleccionado}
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
								style={{ maxHeight: '300px', objectFit: 'contain' }}
							/>
							<Badge bg="danger" className="mb-3">Nintendo Switch</Badge>
							<p><strong>Género:</strong> {juegoSeleccionado.genero}</p>
							<p><strong>Jugadores:</strong> {juegoSeleccionado.jugadores}</p>
							<p><strong>Modalidad:</strong> {juegoSeleccionado.estilo}</p>
							<p>{juegoSeleccionado.descripcion}</p>
							<h4 className="precio-juego">${juegoSeleccionado.precio.toFixed(2)}</h4>
						</Modal.Body>
						<Modal.Footer>
							<Button variant="secondary" onClick={() => setJuegoSeleccionado(null)}>
								Cerrar
							</Button>
							<Button variant="danger" onClick={() => agregarJuego(juegoSeleccionado)}>
								Añadir al carrito
							</Button>
						</Modal.Footer>
					</>
				)}
			</Modal>
		</Container>
	);
}

export default PlataformaNintendo;
