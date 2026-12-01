
import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Tabs, Tab, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const XBOX_SERIES = [
	{
		id: 1,
		nombre: 'Halo Infinite',
		genero: 'Acción / FPS',
		modo: 'Campaña y multijugador · Smart Delivery',
		precio: 59.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWDj5gEbA_l3dz6cwYIoVFQ3JVgl8qn2TOknvwhzL0Og&s=10',
		descripcion: 'Continúa la historia del Jefe Maestro en una aventura de ciencia ficción con combates intensos, exploración y multijugador.'
	},
	{
		id: 2,
		nombre: 'Starfield',
		genero: 'RPG / Ciencia ficción',
		modo: 'Xbox Series X|S · Exploración espacial',
		precio: 69.99,
		imagen: 'https://www.chicasgamers.com/wp-content/uploads/2026/05/portada_resultado-1.webp',
		descripcion: 'Explora un enorme universo, descubre planetas, personaliza tu nave y construye tu propia aventura espacial.'
	},
	{
		id: 3,
		nombre: 'Gears 5',
		genero: 'Acción / Shooter',
		modo: 'Optimizado para Xbox Series X|S',
		precio: 29.99,
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPvP5qnawcpD1PfK4Y0ls1h2yWUz7ccNWiDfaVU7-6qwlMADhDoGY571E&s=10',
		descripcion: 'Enfréntate a una nueva amenaza en una campaña llena de acción, combates cooperativos y modos multijugador.'
	}
];

const XBOX_RETRO = [
	{
		id: 4,
		nombre: 'Red Dead Redemption',
		genero: 'Acción / Mundo abierto',
		modo: 'Retrocompatible · Xbox 360',
		precio: 24.99,
		imagen: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1wyy.jpg',
		descripcion: 'Acompaña a John Marston en una aventura ambientada en el viejo oeste, llena de personajes y paisajes memorables.'
	},
	{
		id: 5,
		nombre: 'Left 4 Dead 2',
		genero: 'Terror / Cooperativo',
		modo: 'Retrocompatible · Xbox 360',
		precio: 14.99,
		imagen: 'https://images.igdb.com/igdb/image/upload/t_cover_big/co1q4v.jpg',
		descripcion: 'Sobrevive a hordas de infectados junto a tus amigos en uno de los clásicos más conocidos de los juegos cooperativos.'
	}
];

function PlataformaXbox() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'Xbox');
	};

	const mostrarJuegos = (juegos) => (
		<Row className="g-4">
			{juegos.map((juego) => (
				<Col key={juego.id} xs={12} sm={6} md={4} lg={3}>
					<Card className="h-100 tarjeta-juego">
						<Card.Img variant="top" src={juego.imagen} alt={juego.nombre} className="imagen-juego" />
						<Card.Body className="d-flex flex-column">
							<Badge bg="success" className="align-self-start mb-2">Xbox</Badge>
							<Card.Title>{juego.nombre}</Card.Title>
							<Card.Text className="text-secondary small">{juego.genero}</Card.Text>
							<Card.Text className="small">{juego.modo}</Card.Text>
							<div className="mt-auto">
								<h5 className="precio-juego">${juego.precio.toFixed(2)}</h5>
								<div className="d-grid gap-2">
									<Button variant="outline-light" onClick={() => setJuegoSeleccionado(juego)}>Ver detalles</Button>
									<Button variant="danger" onClick={() => agregarJuego(juego)}>Añadir al carrito</Button>
								</div>
							</div>
						</Card.Body>
					</Card>
				</Col>
			))}
		</Row>
	);

	return (
		<Container className="mt-4 mb-5">
			<div className="p-4 rounded mb-4 encabezado-plataforma">
				<h1 className="fw-bold mb-2">Xbox</h1>
				<p className="mb-0">Descubre juegos optimizados para Xbox Series X|S y clásicos retrocompatibles.</p>
				<div className="d-flex gap-2 flex-wrap mt-3">
					<Badge bg="success">{XBOX_SERIES.length} juegos Series X|S</Badge>
					<Badge bg="secondary">{XBOX_RETRO.length} juegos retrocompatibles</Badge>
				</div>
			</div>
			<Tabs defaultActiveKey="series" className="mb-4">
				<Tab eventKey="series" title={`Series X|S (${XBOX_SERIES.length})`}>
					<div className="pt-4">{mostrarJuegos(XBOX_SERIES)}</div>
				</Tab>
				<Tab eventKey="retro" title={`Retrocompatibles (${XBOX_RETRO.length})`}>
					<div className="pt-4">{mostrarJuegos(XBOX_RETRO)}</div>
				</Tab>
			</Tabs>
			<Modal show={!!juegoSeleccionado} onHide={() => setJuegoSeleccionado(null)} centered contentClassName="modal-juego">
				{juegoSeleccionado && (
					<>
						<Modal.Header closeButton>
							<Modal.Title>{juegoSeleccionado.nombre}</Modal.Title>
						</Modal.Header>
						<Modal.Body>
							<img src={juegoSeleccionado.imagen} alt={juegoSeleccionado.nombre} className="w-100 rounded mb-3" style={{ maxHeight: '300px', objectFit: 'contain' }} />
							<Badge bg="success" className="mb-2">Xbox</Badge>
							<p><strong>Género:</strong> {juegoSeleccionado.genero}</p>
							<p><strong>Compatibilidad:</strong> {juegoSeleccionado.modo}</p>
							<p>{juegoSeleccionado.descripcion}</p>
							<h4 className="precio-juego">${juegoSeleccionado.precio.toFixed(2)}</h4>
						</Modal.Body>
						<Modal.Footer>
							<Button variant="secondary" onClick={() => setJuegoSeleccionado(null)}>Cerrar</Button>
							<Button variant="danger" onClick={() => agregarJuego(juegoSeleccionado)}>Añadir al carrito</Button>
						</Modal.Footer>
					</>
				)}
			</Modal>
		</Container>
	);
}

export default PlataformaXbox;
