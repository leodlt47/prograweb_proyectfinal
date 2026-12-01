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
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3HOTYopLsQiUfBGC06BnFH2jQl46q6l_liQCkxsFTWIFD3EAJMLytFUOW&s=10'
	},
	{
		id: 'ps2',
		nombre: 'Ghost of Tsushima Director’s Cut',
		plataforma: 'PS5 / PS4',
		genero: 'Acción / Aventura',
		precio: 49.99,
		caracteristica: 'Mundo abierto y combate samurái',
		descripcion: 'Explora la isla de Tsushima y conviértete en Jin Sakai para defender tu hogar de la invasión mongola.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8uwB17mTgW2JO_lVu5gfABLO9pXeLCN2yeK24nC5Xgg&s=10'
	},
	{
		id: 'ps3',
		nombre: 'Horizon Forbidden West',
		plataforma: 'PS5 / PS4',
		genero: 'Acción / RPG',
		precio: 39.99,
		caracteristica: 'Mundo abierto y criaturas mecánicas',
		descripcion: 'Acompaña a Aloy en una aventura por territorios desconocidos para descubrir el origen de una nueva amenaza.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1sXxtz4JAANLhCkChIEGSQKKtNTNzpkRUWDkX6u7jbXUu83LGxnFoIzs&s=10'
	},
	{
		id: 'ps4',
		nombre: 'Ratchet & Clank: Una Dimensión Aparte',
		plataforma: 'PS5',
		genero: 'Acción / Plataformas',
		precio: 44.99,
		caracteristica: 'SSD de alta velocidad y gráficos 4K',
		descripcion: 'Viaja entre dimensiones junto a Ratchet y Clank en una aventura llena de acción y personajes nuevos.',
		imagen: 'https://cdn1.epicgames.com/offer/046aeb7098b94ac3961dad6c5dbe68c0/EGS_RatchetClankRiftApart_InsomniacGames_S1_2560x1440-aea43afcad407b14673456322e63a01b'
	},
	{
		id: 'ps5',
		nombre: 'Gran Turismo 7',
		plataforma: 'PS5 / PS4',
		genero: 'Deportes / Carreras',
		precio: 59.99,
		caracteristica: 'Más de 400 vehículos y carreras',
		descripcion: 'Disfruta de una experiencia de conducción realista con una amplia colección de vehículos y circuitos.',
		imagen: 'https://noticias.coches.com/wp-content/uploads/2021/09/gran-turismo-7-portada.jpg'
	},
	{
		id: 'ps6',
		nombre: 'Minecraft',
		plataforma: 'PS5 / PS4',
		genero: 'Sandbox / Supervivencia',
		precio: 19.99,
		caracteristica: 'Construcción y exploración',
		descripcion: 'Construye, explora y sobrevive en mundos generados de manera infinita. Juega solo o con amigos.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYHuckslnlM-HxxjNMclPSPk5V1z4AYFcSVyR9x4CXw_zMiKE0eqBnhNts&s=10'
	},
	{
		id: 'ps7',
		nombre: 'Red Dead Redemption 2',
		plataforma: 'PS4',
		genero: 'Acción / Aventura',
		precio: 59.99,
		caracteristica: 'Mundo abierto y modo historia',
		descripcion: 'Vive la historia de Arthur Morgan y la banda de Van der Linde en el final de la era del viejo oeste.',
		imagen: 'https://cdn1.epicgames.com/b30b6d1b4dfd4dcc93b5490be5e094e5/offer/RDR2476298253_Epic_Games_Wishlist_RDR2_2560x1440_V01-2560x1440-2a9ebe1f7ee202102555be202d5632ec.jpg'
	},
	{
		id: 'ps8',
		nombre: 'Grand Theft Auto VI',
		plataforma: 'PS5',
		genero: 'Acción / Mundo abierto',
		precio: 69.99,
		caracteristica: 'Vice City y el estado de Leonida',
		descripcion: 'Acompaña a Jason y Lucía en una aventura criminal de mundo abierto ambientada en Leonida.',
		imagen: 'https://generacionxbox.com/wp-content/uploads/2026/06/rockstar-publica-la-portada-oficial-de-gta-6-y-ya-puedes-descargarla-en-4k-para-usarla-como-fondo-scaled.jpg'
	},
	{
		id: 'ps9',
		nombre: 'Plants vs. Zombies: Garden Warfare 2',
		plataforma: 'PS4',
		genero: 'Acción / Shooter',
		precio: 19.99,
		caracteristica: 'Multijugador y batallas por equipos',
		descripcion: 'Elige tu bando y participa en divertidas batallas entre plantas y zombis con diferentes personajes y habilidades.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3gmXWwXWv736yEHI_2ngO8pOsmQGHxb4J07fLhfLhT2JzA_3r9hk_cNp0&s=10'
	},
	{
		id: 'ps10',
		nombre: 'Call of Duty: Warzone',
		plataforma: 'PS5',
		genero: 'Acción / Battle Royale',
		precio: 0,
		caracteristica: 'Combate multijugador online',
		descripcion: 'Entra en intensos enfrentamientos de combate y trabaja con tu equipo para conseguir la victoria.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwAehmcV6l7r72fHZ7pOc8zEc3kalGrrCVbM1_Fn6Dt-kQwvTtTwce4gMo&s=10'
	},
	{
		id: 'ps11',
		nombre: 'Poppy Playtime',
		plataforma: 'PS5 / PS4',
		genero: 'Terror / Puzles',
		precio: 4.99,
		caracteristica: 'Exploración y resolución de acertijos',
		descripcion: 'Explora una fábrica de juguetes abandonada, utiliza el GrabPack y escapa de las criaturas que te persiguen.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlrivVc1e2ei1QLRLN8kOf6pQq3PcGk_QcEyhdUuCtokqWaLO3LaI808wZ&s=10'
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
