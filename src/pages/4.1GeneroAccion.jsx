import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_ACCION = [
	{
		id: 1,
		nombre: 'Devil May Cry 5',
		estudio: 'Capcom',
		precio: 29.99,
		genero: 'Hack & Slash',
		ritmos: 'Combate rápido · 60 FPS',
		imagen: 'https://i.pinimg.com/736x/ca/9e/fc/ca9efc56d92ffb399d2ec0dd5b2b6860.jpg',
		descripcion: 'Enfréntate a poderosos demonios utilizando diferentes personajes, armas y habilidades en combates espectaculares.'
	},
	{
		id: 2,
		nombre: 'DOOM Eternal',
		estudio: 'id Software',
		precio: 39.99,
		genero: 'Shooter',
		ritmos: 'Acción frenética · Arena',
		imagen: 'https://i.pinimg.com/736x/46/eb/13/46eb134d28592514ada1ba16e5d3c244.jpg',
		descripcion: 'Regresa como el Doom Slayer para combatir hordas de demonios en una campaña intensa y llena de acción.'
	},
	{
		id: 3,
		nombre: 'Sekiro: Shadows Die Twice',
		estudio: 'FromSoftware',
		precio: 59.99,
		genero: 'Acción / Aventura',
		ritmos: 'Combate preciso · Jefes',
		imagen: 'https://i.pinimg.com/736x/fb/e5/22/fbe5225d0d30b4a4250cbd16306311ee.jpg',
		descripcion: 'Conviértete en un shinobi y rescata a tu señor en una aventura ambientada en un Japón fantástico.'
	},
	{
		id: 4,
		nombre: 'Hi-Fi Rush',
		estudio: 'Tango Gameworks',
		precio: 29.99,
		genero: 'Acción rítmica',
		ritmos: 'Música · Cel-Shading',
		imagen: 'https://i.pinimg.com/736x/ec/77/20/ec772020ca86582229b0793fe5145d4d.jpg',
		descripcion: 'Combina música y combate en una aventura donde cada golpe, movimiento y escenario sigue el ritmo.'
	},
	{
		id: 5,
		nombre: 'Grand Theft Auto VI',
		estudio: 'Rockstar Games',
		precio: 69.99,
		genero: 'Acción / Mundo abierto',
		ritmos: 'Mundo abierto · Crimen',
		imagen: 'https://generacionxbox.com/wp-content/uploads/2026/06/rockstar-publica-la-portada-oficial-de-gta-6-y-ya-puedes-descargarla-en-4k-para-usarla-como-fondo-scaled.jpg',
		descripcion: 'Explora Leonida y Vice City en una aventura de mundo abierto protagonizada por Jason y Lucia, involucrados en una peligrosa conspiración.'
	},
	{
		id: 6,
		nombre: 'Plants vs. Zombies: Garden Warfare 2',
		estudio: 'PopCap Games',
		precio: 19.99,
		genero: 'Shooter / Acción',
		ritmos: 'Multijugador · Cooperativo',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3gmXWwXWv736yEHI_2ngO8pOsmQGHxb4J07fLhfLhT2JzA_3r9hk_cNp0&s=10',
		descripcion: 'Participa en divertidas batallas entre plantas y zombis utilizando diferentes personajes, habilidades y modos de juego.'
	},
	{
		id: 7,
		nombre: 'Call of Duty: Warzone',
		estudio: 'Activision',
		precio: 0,
		genero: 'Shooter / Battle Royale',
		ritmos: 'Multijugador · Battle Royale',
		imagen: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1938090/header.jpg',
		descripcion: 'Entra en combates de supervivencia a gran escala, consigue equipamiento y lucha junto a tu escuadrón para ser el último equipo en pie.'
	},
	{
		id: 8,
		nombre: 'Red Dead Redemption 2',
		estudio: 'Rockstar Games',
		precio: 59.99,
		genero: 'Acción / Aventura',
		ritmos: 'Mundo abierto · Western',
		imagen: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg',
		descripcion: 'Acompaña a Arthur Morgan y a la banda de Van der Linde en una aventura ambientada en el Salvaje Oeste, llena de acción, exploración y decisiones.'
	}
];

function GeneroAccion() {
	const [busqueda, setBusqueda] = useState('');
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	const filtrados = JUEGOS_ACCION.filter((juego) =>
		[juego.nombre, juego.estudio, juego.genero].some((dato) =>
			dato.toLowerCase().includes(busqueda.toLowerCase())
		)
	);

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'Acción');
	};

	return (
		<Container className="mt-4 mb-5">
			<div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
				<div>
					<Badge bg="danger" className="mb-2">GÉNERO · ACCIÓN</Badge>
					<h1 className="mb-1">Juegos de Acción</h1>
					<p className="text-secondary mb-0">
						Combates intensos, aventuras y desafíos para los amantes de la acción.
					</p>
				</div>
				<Badge bg="dark" className="p-2 fs-6">
					{JUEGOS_ACCION.length} juegos disponibles
				</Badge>
			</div>

			<Form.Control
				type="text"
				placeholder="Buscar por juego, estudio o género..."
				value={busqueda}
				onChange={(e) => setBusqueda(e.target.value)}
				className="mb-4"
			/>

			{filtrados.length > 0 ? (
				<Row className="g-4">
					{filtrados.map((juego) => (
						<Col xs={12} sm={6} md={4} lg={3} key={juego.id}>
							<Card className="h-100 tarjeta-juego">
								<Card.Img
									variant="top"
									src={juego.imagen}
									alt={juego.nombre}
									className="imagen-juego"
								/>
								<Card.Body className="d-flex flex-column">
									<Badge bg="danger" className="align-self-start mb-2">
										Acción
									</Badge>
									<Card.Title>{juego.nombre}</Card.Title>
									<Card.Text className="text-secondary small mb-2">
										{juego.estudio}
									</Card.Text>
									<Card.Text className="small">
										{juego.ritmos}
									</Card.Text>
									<div className="mt-auto">
										<h5 className="precio-juego">
											{juego.precio === 0 ? 'Gratis' : `$${juego.precio.toFixed(2)}`}
										</h5>
										<div className="d-grid gap-2">
											<Button variant="outline-light" onClick={() => setJuegoSeleccionado(juego)}>
												Ver detalles
											</Button>
											<Button variant="danger" onClick={() => agregarJuego(juego)}>
												+ Añadir al carrito
											</Button>
										</div>
									</div>
								</Card.Body>
							</Card>
						</Col>
					))}
				</Row>
			) : (
				<div className="text-center py-5">
					<h4>No se encontraron juegos</h4>
					<p className="text-secondary">Prueba con otro nombre o género.</p>
				</div>
			)}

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
							<Badge bg="danger" className="mb-3">Acción</Badge>
							<p><strong>Estudio:</strong> {juegoSeleccionado.estudio}</p>
							<p><strong>Género:</strong> {juegoSeleccionado.genero}</p>
							<p><strong>Características:</strong> {juegoSeleccionado.ritmos}</p>
							<p>{juegoSeleccionado.descripcion}</p>
							<h4 className="precio-juego">
								{juegoSeleccionado.precio === 0 ? 'Gratis' : `$${juegoSeleccionado.precio.toFixed(2)}`}
							</h4>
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

export default GeneroAccion;
