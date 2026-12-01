import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar, Modal } from 'react-bootstrap';

const JUEGOS_BIBLIOTECA = [
	{
		id: 1,
		nombre: 'The Witcher 3: Wild Hunt',
		plataforma: 'PC',
		horas: 84,
		progreso: 100,
		estado: 'Completado',
		genero: 'RPG / Aventura',
		precio: 39.99,
		descripcion: 'Acompaña a Geralt de Rivia en una aventura de mundo abierto llena de monstruos, misiones y decisiones.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoJ9k5IAPHu_0ADisPohtEpfXUMJHDvMXroe6B46YNZPw4_GYYI_nVv84H&s=10'
	},
	{
		id: 2,
		nombre: 'God of War Ragnarök',
		plataforma: 'PlayStation 5',
		horas: 32,
		progreso: 65,
		estado: 'Jugando',
		genero: 'Acción / Aventura',
		precio: 69.99,
		descripcion: 'Kratos y Atreus emprenden un viaje por los nueve reinos mientras se acerca el Ragnarök.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/2322010/library_hero.jpg'
	},
	{
		id: 3,
		nombre: 'Forza Horizon 5',
		plataforma: 'Xbox Series X',
		horas: 19,
		progreso: 40,
		estado: 'Jugando',
		genero: 'Carreras',
		precio: 59.99,
		descripcion: 'Explora un enorme mundo abierto inspirado en México y participa en emocionantes carreras.',
		imagen: 'https://cdn.cloudflare.steamstatic.com/steam/apps/1551360/library_hero.jpg'
	},
	{
		id: 4,
		nombre: 'Zelda: Tears of the Kingdom',
		plataforma: 'Nintendo Switch',
		horas: 110,
		progreso: 100,
		estado: 'Completado',
		genero: 'Aventura / Acción',
		precio: 59.99,
		descripcion: 'Explora Hyrule y sus islas celestes utilizando nuevas habilidades para resolver desafíos y descubrir secretos.',
		imagen: 'https://images.igdb.com/igdb/image/upload/t_1080p/co4y8j.jpg'
	},
	{
		id: 5,
		nombre: 'Left 4 Dead 2',
		plataforma: 'PC',
		horas: 35,
		progreso: 75,
		estado: 'Jugando',
		genero: 'Acción / Shooter / Terror',
		precio: 9.99,
		descripcion: 'Sobrevive a hordas de infectados junto a tus compañeros en una intensa aventura cooperativa.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpLgJa9UnhIHkEq1Mq6q752SAJSgJBAiP75IuOamoB9Q&s'
	},
	{
		id: 6,
		nombre: 'Plants vs. Zombies: Garden Warfare 2',
		plataforma: 'PC',
		horas: 22,
		progreso: 100,
		estado: 'Completado',
		genero: 'Acción / Shooter',
		precio: 19.99,
		descripcion: 'Participa en divertidas batallas multijugador entre plantas y zombis, utilizando personajes y habilidades únicas.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3gmXWwXWv736yEHI_2ngO8pOsmQGHxb4J07fLhfLhT2JzA_3r9hk_cNp0&s=10'
	},
	{
		id: 7,
		nombre: 'Super Smash Bros. Ultimate',
		plataforma: 'Nintendo Switch',
		horas: 48,
		progreso: 80,
		estado: 'Jugando',
		genero: 'Lucha / Acción',
		precio: 59.99,
		descripcion: 'Reúne a personajes icónicos de los videojuegos en combates frenéticos con escenarios y modos variados.',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3axCplfA3dGjXi5tHjb7wRqvwLDj75yYgyWOgN190JsJoLBQ1NT49D3M&s=10'
	}
];

function Biblioteca() {
	const [filtro, setFiltro] = useState('Todos');
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);

	const juegosFiltrados = JUEGOS_BIBLIOTECA.filter((juego) =>
		filtro === 'Todos' || juego.estado === filtro
	);

	const totalHoras = JUEGOS_BIBLIOTECA.reduce((total, juego) => total + juego.horas, 0);
	const totalCompletados = JUEGOS_BIBLIOTECA.filter((juego) => juego.estado === 'Completado').length;
	const totalJugando = JUEGOS_BIBLIOTECA.filter((juego) => juego.estado === 'Jugando').length;

	return (
		<div className="pagina-biblioteca">
			<Container className="py-5">
				<div className="seccion-titulo mb-5">
					<Badge bg="danger">PIXELVAULT STORE</Badge>
					<h1>MI BIBLIOTECA</h1>
					<p>Tu colección personal. Consulta tus juegos y continúa donde lo dejaste.</p>
				</div>

				<Row className="g-4 mb-5">
					<Col xs={12} sm={6} lg={3}>
						<Card className="estadistica-biblioteca h-100">
							<Card.Body>
								<h6>Juegos registrados</h6>
								<h2>{JUEGOS_BIBLIOTECA.length}</h2>
							</Card.Body>
						</Card>
					</Col>
					<Col xs={12} sm={6} lg={3}>
						<Card className="estadistica-biblioteca h-100">
							<Card.Body>
								<h6>Horas jugadas</h6>
								<h2>{totalHoras} h</h2>
							</Card.Body>
						</Card>
					</Col>
					<Col xs={12} sm={6} lg={3}>
						<Card className="estadistica-biblioteca h-100">
							<Card.Body>
								<h6>Completados</h6>
								<h2>{totalCompletados}</h2>
							</Card.Body>
						</Card>
					</Col>
					<Col xs={12} sm={6} lg={3}>
						<Card className="estadistica-biblioteca h-100">
							<Card.Body>
								<h6>En progreso</h6>
								<h2>{totalJugando}</h2>
							</Card.Body>
						</Card>
					</Col>
				</Row>

				<div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
					<div>
						<h2>Mis juegos</h2>
						<p className="texto-secundario">
							Mostrando {juegosFiltrados.length} juegos
						</p>
					</div>
					<div className="d-flex flex-wrap gap-2">
						{['Todos', 'Jugando', 'Completado'].map((opcion) => (
							<Button
								key={opcion}
								variant={filtro === opcion ? 'danger' : 'outline-danger'}
								onClick={() => setFiltro(opcion)}
							>
								{opcion}
							</Button>
						))}
					</div>
				</div>

				<Row className="g-4">
					{juegosFiltrados.map((juego) => (
						<Col key={juego.id} xs={12} sm={6} lg={3}>
							<Card className="tarjeta-juego tarjeta-biblioteca h-100">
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
									<Badge
										bg={juego.estado === 'Completado' ? 'success' : 'danger'}
										className="align-self-start mb-2"
									>
										{juego.estado}
									</Badge>
									<Card.Title>{juego.nombre}</Card.Title>
									<p className="texto-secundario">{juego.plataforma}</p>
									<div className="mb-3">
										<div className="d-flex justify-content-between mb-1">
											<small>Progreso</small>
											<strong>{juego.progreso}%</strong>
										</div>
										<ProgressBar now={juego.progreso} variant="danger" />
									</div>
									<div className="informacion-horas">
										<span>Horas jugadas</span>
										<strong>{juego.horas} h</strong>
									</div>
									<h4 className="precio-juego mt-3">
										${juego.precio.toFixed(2)}
									</h4>
									<Button
										variant="outline-danger"
										className="w-100 mt-auto"
										onClick={() => setJuegoSeleccionado(juego)}
									>
										Ver detalles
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
									className="w-100 mb-3"
									onError={(e) => {
										e.currentTarget.src = 'https://placehold.co/600x338/151515/e63946?text=PixelVault+Store';
									}}
								/>
								<Badge bg="danger">{juegoSeleccionado.genero}</Badge>
								<p className="mt-3">{juegoSeleccionado.descripcion}</p>
								<p><strong>Plataforma:</strong> {juegoSeleccionado.plataforma}</p>
								<p><strong>Estado:</strong> {juegoSeleccionado.estado}</p>
								<p><strong>Horas jugadas:</strong> {juegoSeleccionado.horas} h</p>
								<p><strong>Progreso:</strong> {juegoSeleccionado.progreso}%</p>
								<h3 className="precio-juego">
									${juegoSeleccionado.precio.toFixed(2)}
								</h3>
							</Modal.Body>
							<Modal.Footer>
								<Button variant="danger" onClick={() => setJuegoSeleccionado(null)}>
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

export default Biblioteca;
