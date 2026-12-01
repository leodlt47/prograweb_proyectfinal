
import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_PC = [
	{
		id: 1,
		nombre: 'Counter-Strike 2 Prime Pack',
		genero: 'Shooter Competitivo',
		precio: 14.99,
		ram: '16 GB',
		almacenamiento: '85 GB SSD',
		procesador: 'Intel Core i5',
		descripcion: 'Compite en enfrentamientos tácticos por equipos. Domina los mapas y mejora tu puntería.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/730/library_hero.jpg'
	},
	{
		id: 2,
		nombre: 'Baldur’s Gate III',
		genero: 'RPG / Fantasía',
		precio: 59.99,
		ram: '16 GB',
		almacenamiento: '150 GB SSD',
		procesador: 'Intel Core i5',
		descripcion: 'Vive una aventura de rol donde tus decisiones cambian la historia y el destino de tus personajes.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1086940/library_hero.jpg'
	},
	{
		id: 3,
		nombre: 'Age of Empires IV: Anniversary',
		genero: 'Estrategia RTS',
		precio: 39.99,
		ram: '16 GB',
		almacenamiento: '90 GB',
		procesador: 'Intel Core i5',
		descripcion: 'Construye civilizaciones, administra recursos y dirige ejércitos en batallas históricas.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1466860/library_hero.jpg'
	},
	{
		id: 4,
		nombre: 'Terraria',
		genero: 'Sandbox / Aventura',
		precio: 9.99,
		ram: '4 GB',
		almacenamiento: '500 MB',
		procesador: 'Dual Core 3.0 GHz',
		descripcion: 'Explora mundos, construye refugios, fabrica herramientas y combate criaturas.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/105600/library_hero.jpg'
	},
	{
		id: 5,
		nombre: 'Minecraft',
		genero: 'Sandbox / Supervivencia',
		precio: 29.99,
		ram: '4 GB',
		almacenamiento: '2 GB',
		procesador: 'Intel Core i3',
		descripcion: 'Explora mundos infinitos, construye estructuras y sobrevive utilizando los recursos que encuentres.',
		imagen: 'https://images.igdb.com/igdb/image/upload/t_1080p/co49x5.jpg'
	},
	{
		id: 6,
		nombre: 'Left 4 Dead 2',
		genero: 'Acción / Terror',
		precio: 9.99,
		ram: '2 GB',
		almacenamiento: '13 GB',
		procesador: 'Pentium 4 3.0 GHz',
		descripcion: 'Sobrevive a hordas de infectados junto a tus compañeros en una intensa aventura cooperativa.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/550/library_hero.jpg'
	},
	{
		id: 7,
		nombre: 'Warcraft III',
		genero: 'Estrategia / Fantasía',
		precio: 29.99,
		ram: '4 GB',
		almacenamiento: '30 GB',
		procesador: 'Intel Core i3',
		descripcion: 'Dirige ejércitos, desarrolla tu economía y descubre una historia épica en el universo de Warcraft.',
		imagen: 'https://images.igdb.com/igdb/image/upload/t_1080p/co1wyy.jpg'
	},
	{
		id: 8,
		nombre: 'Red Dead Redemption 2',
		genero: 'Acción / Aventura',
		precio: 59.99,
		ram: '12 GB',
		almacenamiento: '150 GB',
		procesador: 'Intel Core i5',
		descripcion: 'Acompaña a Arthur Morgan y la banda de Van der Linde en una aventura de mundo abierto ambientada en el viejo oeste.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_hero.jpg'
	},
	{
		id: 9,
		nombre: 'Plants vs. Zombies: Garden Warfare 2',
		genero: 'Acción / Shooter',
		precio: 19.99,
		ram: '8 GB',
		almacenamiento: '40 GB',
		procesador: 'Intel Core i5',
		descripcion: 'Participa en divertidas batallas entre plantas y zombis con personajes, habilidades y modos multijugador.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1922560/library_hero.jpg'
	},
	{
		id: 10,
		nombre: 'Call of Duty: Warzone',
		genero: 'Acción / Battle Royale',
		precio: 0,
		ram: '16 GB',
		almacenamiento: '125 GB o más',
		procesador: 'Intel Core i5',
		descripcion: 'Entra en un campo de batalla multijugador de gran escala y lucha por ser el último equipo en pie.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1962663/library_hero.jpg'
	},
	{
		id: 11,
		nombre: 'Poppy Playtime',
		genero: 'Terror / Puzles',
		precio: 9.99,
		ram: '8 GB',
		almacenamiento: '20 GB',
		procesador: 'Intel Core i5',
		descripcion: 'Explora una fábrica de juguetes abandonada, resuelve acertijos y escapa de criaturas aterradoras.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1721470/library_hero.jpg'
	}
];

function PlataformaPC() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'PC');
	};

	return (
		<div className="pagina-plataforma">
			<Container className="py-5">
				<div className="seccion-titulo mb-5">
					<Badge bg="danger">PIXELVAULT STORE</Badge>
					<h1>JUEGOS PARA PC</h1>
					<p>Descubre nuestra selección de juegos para computadora.</p>
					<h5>{JUEGOS_PC.length} juegos disponibles</h5>
				</div>

				<Row className="g-4">
					{JUEGOS_PC.map((juego) => (
						<Col key={juego.id} xs={12} sm={6} lg={3}>
							<Card className="tarjeta-juego h-100">
								<Card.Img
									variant="top"
									src={juego.imagen}
									alt={juego.nombre}
									className="imagen-biblioteca"
									onError={(e) => {
										e.currentTarget.src = 'https://placehold.co/600x338/151515/e63946?text=PixelVault+Store';
									}}
								/>
								<Card.Body className="d-flex flex-column">
									<Badge bg="danger" className="align-self-start mb-2">PC</Badge>
									<Card.Title>{juego.nombre}</Card.Title>
									<p className="texto-secundario">{juego.genero}</p>
									<h3 className="precio-juego mt-auto">
										{juego.precio === 0 ? 'Gratis' : `$${juego.precio.toFixed(2)}`}
									</h3>
									<Button
										variant="outline-danger"
										className="w-100 mb-2"
										onClick={() => setJuegoSeleccionado(juego)}
									>
										Ver detalles
									</Button>
									<Button
										variant="danger"
										className="w-100"
										onClick={() => agregarJuego(juego)}
									>
										{juego.precio === 0 ? 'Obtener gratis' : 'Añadir al carrito'}
									</Button>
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
							<Modal.Header closeButton closeVariant="white">
								<Modal.Title>{juegoSeleccionado.nombre}</Modal.Title>
							</Modal.Header>
							<Modal.Body>
								<img
									src={juegoSeleccionado.imagen}
									alt={juegoSeleccionado.nombre}
									className="w-100 mb-3 imagen-biblioteca"
									onError={(e) => {
										e.currentTarget.src = 'https://placehold.co/600x338/151515/e63946?text=PixelVault+Store';
									}}
								/>
								<Badge bg="danger">{juegoSeleccionado.genero}</Badge>
								<p className="mt-3">{juegoSeleccionado.descripcion}</p>
								<h5>Requisitos del sistema</h5>
								<p><strong>RAM:</strong> {juegoSeleccionado.ram}</p>
								<p><strong>Almacenamiento:</strong> {juegoSeleccionado.almacenamiento}</p>
								<p><strong>Procesador:</strong> {juegoSeleccionado.procesador}</p>
								<h3 className="precio-juego">
									{juegoSeleccionado.precio === 0 ? 'Gratis' : `$${juegoSeleccionado.precio.toFixed(2)}`}
								</h3>
							</Modal.Body>
							<Modal.Footer>
								<Button variant="danger" onClick={() => agregarJuego(juegoSeleccionado)}>
									{juegoSeleccionado.precio === 0 ? 'Obtener gratis' : 'Añadir al carrito'}
								</Button>
								<Button variant="secondary" onClick={() => setJuegoSeleccionado(null)}>
									Cerrar
								</Button>
							</Modal.Footer>
						</>
					)}
				</Modal>
			</Container>
		</div>
	);
}

export default PlataformaPC;
