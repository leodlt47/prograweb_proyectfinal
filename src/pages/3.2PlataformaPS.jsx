import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal, Alert } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_PS = [
	{
		id: 'ps1',
		nombre: 'Marvel’s Spider-Man 2',
		plataforma: 'PS5',
		genero: 'Acción / Aventura',
		precio: 69.99,
		caracteristica: 'Gráficos 4K, Ray Tracing y DualSense',
		descripcion: 'Controla a Peter Parker y Miles Morales mientras protegen Nueva York de nuevas amenazas.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2651280/library_hero.jpg'
	},
	{
		id: 'ps2',
		nombre: 'Ghost of Tsushima Director’s Cut',
		plataforma: 'PS5 / PS4',
		genero: 'Acción / Aventura',
		precio: 49.99,
		caracteristica: 'Mundo abierto y combate samurái',
		descripcion: 'Explora la isla de Tsushima y conviértete en Jin Sakai para defender tu hogar de la invasión mongola.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2215430/library_hero.jpg'
	},
	{
		id: 'ps3',
		nombre: 'Horizon Forbidden West',
		plataforma: 'PS5 / PS4',
		genero: 'Acción / RPG',
		precio: 39.99,
		caracteristica: 'Mundo abierto y criaturas mecánicas',
		descripcion: 'Acompaña a Aloy en una aventura por territorios desconocidos para descubrir el origen de una nueva amenaza.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2420110/library_hero.jpg'
	},
	{
		id: 'ps4',
		nombre: 'Ratchet & Clank: Una Dimensión Aparte',
		plataforma: 'PS5',
		genero: 'Acción / Plataformas',
		precio: 44.99,
		caracteristica: 'SSD de alta velocidad y gráficos 4K',
		descripcion: 'Viaja entre dimensiones junto a Ratchet y Clank en una aventura llena de acción y personajes nuevos.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1895880/library_hero.jpg'
	},
	{
		id: 'ps5',
		nombre: 'Gran Turismo 7',
		plataforma: 'PS5 / PS4',
		genero: 'Deportes / Carreras',
		precio: 59.99,
		caracteristica: 'Más de 400 vehículos y carreras',
		descripcion: 'Disfruta de una experiencia de conducción realista con una amplia colección de vehículos y circuitos.',
		imagen: 'https://thumb.wikimedia.org/wikipedia/en/thumb/1/14/Gran_Turismo_7_cover_art.jpg/250px-Gran_Turismo_7_cover_art.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail'
	},
	{
		id: 'ps6',
		nombre: 'Minecraft',
		plataforma: 'PS5 / PS4',
		genero: 'Sandbox / Supervivencia',
		precio: 19.99,
		caracteristica: 'Construcción y exploración',
		descripcion: 'Construye, explora y sobrevive en mundos generados de manera infinita. Juega solo o con amigos.',
		imagen: 'https://images.igdb.com/igdb/image/upload/t_1080p/co49x5.jpg'
	},
	{
		id: 'ps7',
		nombre: 'Red Dead Redemption 2',
		plataforma: 'PS4',
		genero: 'Acción / Aventura',
		precio: 59.99,
		caracteristica: 'Mundo abierto y modo historia',
		descripcion: 'Vive la historia de Arthur Morgan y la banda de Van der Linde en el final de la era del viejo oeste.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1174180/library_hero.jpg'
	},
	{
		id: 'ps8',
		nombre: 'Grand Theft Auto VI',
		plataforma: 'PS5',
		genero: 'Acción / Mundo abierto',
		precio: 69.99,
		caracteristica: 'Vice City y el estado de Leonida',
		descripcion: 'Acompaña a Jason y Lucía en una aventura criminal de mundo abierto ambientada en Leonida.',
		imagen: 'https://i.3djuegos.com/juegos/16751/grand_theft_auto_vi/fotos/ficha/grand_theft_auto_vi-5959272.jpg'
	},
	{
		id: 'ps9',
		nombre: 'Plants vs. Zombies: Garden Warfare 2',
		plataforma: 'PS4',
		genero: 'Acción / Shooter',
		precio: 19.99,
		caracteristica: 'Multijugador y batallas por equipos',
		descripcion: 'Elige tu bando y participa en divertidas batallas entre plantas y zombis con diferentes personajes y habilidades.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1922560/library_hero.jpg'
	},
	{
		id: 'ps10',
		nombre: 'Call of Duty: Warzone',
		plataforma: 'PS5',
		genero: 'Acción / Battle Royale',
		precio: 0,
		caracteristica: 'Combate multijugador online',
		descripcion: 'Entra en intensos enfrentamientos de combate y trabaja con tu equipo para conseguir la victoria.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1962663/library_hero.jpg'
	},
	{
		id: 'ps11',
		nombre: 'Poppy Playtime',
		plataforma: 'PS5 / PS4',
		genero: 'Terror / Puzles',
		precio: 4.99,
		caracteristica: 'Exploración y resolución de acertijos',
		descripcion: 'Explora una fábrica de juguetes abandonada, utiliza el GrabPack y escapa de las criaturas que te persiguen.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1721470/library_hero.jpg'
	}
];

function PlataformaPS() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito, mensaje, limpiarMensaje } = useCarrito();

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'PlayStation');
	};

	return (
		<div className="pagina-plataforma">
			<Container className="py-5">
				<div className="seccion-titulo mb-5">
					<Badge bg="danger">PIXELVAULT STORE</Badge>
					<h1>JUEGOS PARA PLAYSTATION</h1>
					<p>Descubre nuestra selección de juegos para PlayStation.</p>
					<h5>{JUEGOS_PS.length} juegos disponibles</h5>
				</div>

				{mensaje && (
					<Alert variant="success" dismissible onClose={limpiarMensaje}>
						{mensaje}
					</Alert>
				)}

				<Row className="g-4">
					{JUEGOS_PS.map((juego) => (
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
									<Badge bg="danger" className="align-self-start mb-2">
										{juego.plataforma}
									</Badge>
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
									style={{ aspectRatio: '16 / 9', objectFit: 'cover' }}
									onError={(e) => {
										e.currentTarget.src = 'https://placehold.co/600x338/151515/e63946?text=PixelVault+Store';
									}}
								/>
								<Badge bg="danger">{juegoSeleccionado.plataforma}</Badge>
								<Badge bg="secondary" className="ms-2">{juegoSeleccionado.genero}</Badge>
								<p className="mt-3">{juegoSeleccionado.descripcion}</p>
								<h5>Características</h5>
								<p>{juegoSeleccionado.caracteristica}</p>
								<h5>Plataforma compatible</h5>
								<p>{juegoSeleccionado.plataforma}</p>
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

export default PlataformaPS;
