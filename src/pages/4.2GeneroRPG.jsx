import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_RPG = [
	{
		id: 1,
		nombre: 'Persona 5 Royal',
		estudio: 'Atlus',
		sistema: 'Por turnos + Fusión',
		duracion: '100+ horas',
		precio: 59.99,
		enfoque: 'Historia social y mazmorras',
		imagen: 'https://i.blogs.es/a2f15a/p5r_1920_1200/1366_2000.jpeg',
		descripcion: 'Vive una aventura como estudiante y líder de los Ladrones Fantasma, explorando mazmorras y cambiando el corazón de las personas.'
	},
	{
		id: 2,
		nombre: 'Cyberpunk 2077',
		estudio: 'CD Projekt Red',
		sistema: 'RPG en primera persona',
		duracion: '60 - 90 horas',
		precio: 49.99,
		enfoque: 'Ciudad abierta e implantes',
		imagen: 'https://i.blogs.es/29a8b9/cp77-kv-en-1-/1366_2000.jpeg',
		descripcion: 'Explora Night City, personaliza a V y toma decisiones en una historia de ciencia ficción llena de tecnología y conflictos.'
	},
	{
		id: 3,
		nombre: 'Final Fantasy VII Remake',
		estudio: 'Square Enix',
		sistema: 'Acción táctica ATB',
		duracion: '40 - 65 horas',
		precio: 49.99,
		enfoque: 'Escuadrón y materias',
		imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1oMnReaOfbTKR3H7xPqtL4-PkOvc_NXS0TCqmsLy4-rF26D_UkO9MqjI&s=10',
		descripcion: 'Acompaña a Cloud Strife y sus aliados en una aventura épica ambientada en la ciudad de Midgar.'
	},
	{
		id: 4,
		nombre: 'Sea of Stars',
		estudio: 'Sabotage Studio',
		sistema: 'RPG clásico por turnos',
		duracion: '30 - 40 horas',
		precio: 34.99,
		enfoque: 'Aventura retro y sincronía',
		imagen: 'https://eljugonsolitario.com/wp-content/uploads/2023/10/portada-sea-of-stars.jpg',
		descripcion: 'Disfruta de un RPG inspirado en los clásicos, con combates por turnos, exploración y una historia fantástica.'
	}
];

function GeneroRPG() {
	const [busqueda, setBusqueda] = useState('');
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	const filtrados = JUEGOS_RPG.filter((juego) =>
		[juego.nombre, juego.estudio, juego.sistema].some((dato) =>
			dato.toLowerCase().includes(busqueda.toLowerCase())
		)
	);

	const agregarJuego = (juego) => {
		agregarAlCarrito(juego, 'RPG');
	};

	return (
		<Container className="mt-4 mb-5">
			<div className="p-4 rounded mb-4 encabezado-plataforma">
				<Badge bg="danger" className="mb-2">GÉNERO · RPG</Badge>
				<h1 className="fw-bold mb-2">Juegos RPG y Rol</h1>
				<p className="mb-0">
					Explora mundos extensos, desarrolla personajes y vive historias llenas de decisiones.
				</p>
				<Badge bg="secondary" className="mt-3">
					{JUEGOS_RPG.length} juegos disponibles
				</Badge>
			</div>

			<Form.Control
				type="text"
				placeholder="Buscar por juego, estudio o sistema..."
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
									<Badge bg="danger" className="align-self-start mb-2">RPG</Badge>
									<Card.Title>{juego.nombre}</Card.Title>
									<Card.Text className="text-secondary small mb-2">
										{juego.estudio}
									</Card.Text>
									<Card.Text className="small">
										{juego.sistema}
									</Card.Text>
									<div className="small mb-3">
										<Badge bg="info" text="dark">{juego.duracion}</Badge>
									</div>
									<div className="mt-auto">
										<h5 className="precio-juego">${juego.precio.toFixed(2)}</h5>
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
					<p className="text-secondary">Intenta buscar con otro término.</p>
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
							<Badge bg="danger" className="mb-3">RPG</Badge>
							<p><strong>Estudio:</strong> {juegoSeleccionado.estudio}</p>
							<p><strong>Sistema:</strong> {juegoSeleccionado.sistema}</p>
							<p><strong>Duración:</strong> {juegoSeleccionado.duracion}</p>
							<p><strong>Enfoque:</strong> {juegoSeleccionado.enfoque}</p>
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

export default GeneroRPG;
