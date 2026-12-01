
import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Form } from 'react-bootstrap';

const HILOS_INICIALES = [
	{
		id: 1,
		autor: 'Marco_RPG',
		etiqueta: 'RPG',
		titulo: '¿Cuál es el mejor sistema de combate por turnos de los últimos años?',
		resumen: 'Debatimos sobre mecánicas de ritmo, debilidades elementales y duración de campañas.',
		likes: 18,
	},
	{
		id: 2,
		autor: 'ValeFPS',
		etiqueta: 'PC / FPS',
		titulo: 'Configuración gráfica para mantener 144 FPS estables en shooters',
		resumen: 'Compartan qué ajustes bajan primero sin perder visibilidad de enemigos en mapas amplios.',
		likes: 24,
	},
	{
		id: 3,
		autor: 'NintenFan',
		etiqueta: 'Multijugador',
		titulo: 'Top 5 juegos para jugar en sofá con amigos el fin de semana',
		resumen: 'Carreras, fiestas y cooperativos locales fáciles de aprender en 5 minutos.',
		likes: 15,
	},
];

function ComunidadForo() {
	const [hilos, setHilos] = useState(HILOS_INICIALES);
	const [nuevoTitulo, setNuevoTitulo] = useState('');
	const [nuevoResumen, setNuevoResumen] = useState('');
	const [mensaje, setMensaje] = useState('');

	const darLike = (id) => {
		setHilos((prev) =>
			prev.map((hilo) =>
				hilo.id === id ? { ...hilo, likes: hilo.likes + 1 } : hilo
			)
		);
	};

	const agregarHilo = (e) => {
		e.preventDefault();

		if (!nuevoTitulo.trim() || !nuevoResumen.trim()) {
			setMensaje('Completa el título y la descripción del tema.');
			return;
		}

		const nuevo = {
			id: Date.now(),
			autor: 'JugadorInvitado',
			etiqueta: 'Debate',
			titulo: nuevoTitulo.trim(),
			resumen: nuevoResumen.trim(),
			likes: 0,
		};

		setHilos((prev) => [nuevo, ...prev]);
		setNuevoTitulo('');
		setNuevoResumen('');
		setMensaje('¡Tu tema se publicó correctamente!');
	};

	return (
		<Container className="py-4">
			<div className="encabezado-plataforma mb-4">
				<Badge bg="dark" className="mb-2">COMUNIDAD · FORO</Badge>
				<h2 className="fw-bold">Foro de Jugadores</h2>
				<p className="text-secondary mb-0">
					Comparte opiniones, pide recomendaciones y participa en debates con otros jugadores.
				</p>
				<Badge bg="secondary" className="mt-3">
					{hilos.length} temas publicados
				</Badge>
			</div>

			<Card className="tarjeta-juego mb-4">
				<Card.Body className="p-4">
					<h5 className="fw-bold mb-3">Publicar nuevo tema</h5>

					<Form onSubmit={agregarHilo}>
						<Form.Group className="mb-3">
							<Form.Label>Título del debate</Form.Label>
							<Form.Control
								type="text"
								placeholder="Escribe el título de tu tema..."
								value={nuevoTitulo}
								onChange={(e) => setNuevoTitulo(e.target.value)}
								maxLength={100}
							/>
						</Form.Group>

						<Form.Group className="mb-3">
							<Form.Label>Descripción</Form.Label>
							<Form.Control
								as="textarea"
								rows={3}
								placeholder="Escribe tu comentario o pregunta..."
								value={nuevoResumen}
								onChange={(e) => setNuevoResumen(e.target.value)}
								maxLength={500}
							/>
						</Form.Group>

						{mensaje && (
							<p className="small text-secondary mb-3">{mensaje}</p>
						)}

						<Button type="submit" variant="dark">
							Publicar tema
						</Button>
					</Form>
				</Card.Body>
			</Card>

			<div className="mb-3">
				<h4 className="fw-bold">Debates de la comunidad</h4>
			</div>

			<Row className="g-4">
				{hilos.map((hilo) => (
					<Col key={hilo.id} xs={12} md={6} lg={4}>
						<Card className="tarjeta-juego h-100">
							<Card.Body className="d-flex flex-column">
								<div className="d-flex justify-content-between align-items-center mb-3">
									<small className="text-secondary">
										Por <strong>{hilo.autor}</strong>
									</small>
									<Badge bg="secondary">{hilo.etiqueta}</Badge>
								</div>

								<Card.Title>{hilo.titulo}</Card.Title>

								<Card.Text className="text-secondary">
									{hilo.resumen}
								</Card.Text>

								<div className="mt-auto pt-3">
									<Button
										size="sm"
										variant="outline-danger"
										onClick={() => darLike(hilo.id)}
									>
										♥ Me gusta ({hilo.likes})
									</Button>
								</div>
							</Card.Body>
						</Card>
					</Col>
				))}
			</Row>
		</Container>
	);
}

export default ComunidadForo;
