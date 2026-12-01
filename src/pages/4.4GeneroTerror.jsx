
import { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';

const JUEGOS_TERROR = [
	{
		id: 1,
		nombre: 'Resident Evil 4 Remake',
		estudio: 'Capcom',
		tension: 'Alta',
		estilo: 'Survival Horror · Acción',
		precio: 39.99,
		imagen: 'https://i.pinimg.com/236x/4e/e4/87/4ee487d403e72b09df120c5dcf7c13a7.jpg',
		descripcion: 'Leon S. Kennedy debe rescatar a la hija del presidente en una aldea aislada, enfrentándose a enemigos infectados y peligros desconocidos.'
	},
	{
		id: 2,
		nombre: 'Silent Hill 2 Remake',
		estudio: 'Bloober Team',
		tension: 'Extrema',
		estilo: 'Terror Psicológico · Niebla',
		precio: 69.99,
		imagen: 'https://i.pinimg.com/736x/ab/47/6d/ab476dc7df713531cce9bef7c096ef6a.jpg',
		descripcion: 'James Sunderland llega al misterioso pueblo de Silent Hill tras recibir una carta de su esposa fallecida. Allí descubrirá horrores relacionados con su pasado.'
	},
	{
		id: 3,
		nombre: 'Outlast Trials',
		estudio: 'Red Barrels',
		tension: 'Alta',
		estilo: 'Sigilo Cooperativo · Persecución',
		precio: 29.99,
		imagen: 'https://i.pinimg.com/1200x/c8/75/8f/c8758fd8305d652adbcb9ac598622bf9.jpg',
		descripcion: 'Participa en experimentos de una organización secreta. Sobrevive a pruebas aterradoras, escóndete de tus perseguidores y coopera con otros jugadores.'
	},
	{
		id: 4,
		nombre: 'Alan Wake 2',
		estudio: 'Remedy Entertainment',
		tension: 'Moderada-Alta',
		estilo: 'Thriller Sobrenatural · Investigación',
		precio: 49.99,
		imagen: 'https://i.pinimg.com/236x/d1/12/63/d11263cb12c21e5dfba2028277613d96.jpg',
		descripcion: 'Un escritor atrapado en una realidad oscura intenta escapar mientras una agente del FBI investiga una serie de asesinatos sobrenaturales.'
	},
	{
		id: 5,
		nombre: 'Five Nights at Freddy’s',
		estudio: 'Scott Cawthon',
		tension: 'Alta',
		estilo: 'Terror · Supervivencia · Animatrónicos',
		precio: 4.99,
		imagen: 'https://static.wikia.nocookie.net/freddy-fazbears-pizza/images/9/95/FiveNightsAtFreddys.png/revision/latest?cb=20250910131630&path-prefix=es',
		descripcion: 'Trabaja como guardia nocturno en una pizzería donde los animatrónicos cobran vida. Vigila las cámaras y administra la energía para sobrevivir hasta el amanecer.'
	},
	{
		id: 6,
		nombre: 'Poppy Playtime',
		estudio: 'Mob Entertainment',
		tension: 'Alta',
		estilo: 'Survival Horror · Puzles',
		precio: 19.99,
		imagen: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1721470/header.jpg',
		descripcion: 'Explora una fábrica de juguetes abandonada, resuelve acertijos y evita a las criaturas que habitan sus instalaciones.'
	},
	{
		id: 7,
		nombre: 'Left 4 Dead 2',
		estudio: 'Valve',
		tension: 'Alta',
		estilo: 'Terror de Supervivencia · Shooter Cooperativo',
		precio: 9.99,
		imagen: 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/header.jpg',
		descripcion: 'Forma parte de un grupo de supervivientes que debe atravesar ciudades infestadas de zombis. Coopera con tu equipo, utiliza diferentes armas y sobrevive a las hordas de infectados.'
	}
];

function GeneroTerror() {
	const [juegoSeleccionado, setJuegoSeleccionado] = useState(null);
	const { agregarAlCarrito } = useCarrito();

	return (
		<Container className="py-4">
			<div className="encabezado-plataforma mb-4">
				<h2 className="text-danger fw-bold">Juegos de Terror</h2>
				<p className="text-secondary">Sobrevive a tus peores pesadillas y descubre experiencias aterradoras.</p>
			</div>

			<Row className="g-4">
				{JUEGOS_TERROR.map((juego) => (
					<Col key={juego.id} xs={12} sm={6} lg={4}>
						<Card className="tarjeta-juego h-100">
							<Card.Img
								variant="top"
								src={juego.imagen}
								className="imagen-juego"
							/>
							<Card.Body className="d-flex flex-column">
								<div className="d-flex justify-content-between align-items-center mb-2">
									<Badge bg="danger">{juego.tension}</Badge>
									<small className="text-secondary">{juego.estudio}</small>
								</div>

								<Card.Title>{juego.nombre}</Card.Title>
								<Card.Text className="text-secondary">
									{juego.estilo}
								</Card.Text>

								<div className="mt-auto">
									<h5 className="precio-juego text-danger">
										${juego.precio.toFixed(2)}
									</h5>

									<div className="d-grid gap-2">
										<Button
											variant="outline-danger"
											onClick={() => setJuegoSeleccionado(juego)}
										>
											Ver detalles
										</Button>
										<Button
											variant="danger"
											onClick={() => agregarAlCarrito(juego, 'Terror')}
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
							<p>{juegoSeleccionado.descripcion}</p>
							<p><strong>Desarrollador:</strong> {juegoSeleccionado.estudio}</p>
							<p><strong>Nivel de tensión:</strong> {juegoSeleccionado.tension}</p>
							<p><strong>Género:</strong> {juegoSeleccionado.estilo}</p>
							<h5 className="text-danger">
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
								variant="danger"
								onClick={() => {
									agregarAlCarrito(juegoSeleccionado, 'Terror');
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

export default GeneroTerror;
