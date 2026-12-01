import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button } from 'react-bootstrap';

const EVENTOS = [
	{
		id: 1,
		nombre: 'Copa Universitaria de Carreras',
		fecha: '12 Dic 2026',
		modalidad: '1v1 / Contrarreloj',
		premio: '$150 en tarjetas regalo',
		cupos: '14 / 32',
	},
	{
		id: 2,
		nombre: 'Torneo Nocturno de Shooters',
		fecha: '18 Dic 2026',
		modalidad: 'Equipos de 3 (PC)',
		premio: 'Pack Periféricos Gamer',
		cupos: '21 / 24',
	},
	{
		id: 3,
		nombre: 'Maratón de Speedrun RPG',
		fecha: '27 Dic 2026',
		modalidad: 'Categoría Any%',
		premio: 'Insignia + Juego a elección',
		cupos: '9 / 20',
	},
];

function ComunidadEventos() {
	const [inscritos, setInscritos] = useState([]);

	const alternarInscripcion = (id) => {
		setInscritos((prev) =>
			prev.includes(id)
				? prev.filter((item) => item !== id)
				: [...prev, id]
		);
	};

	return (
		<Container className="py-4">
			<div className="encabezado-plataforma mb-4">
				<Badge bg="warning" text="dark" className="mb-2">
					COMUNIDAD · EVENTOS
				</Badge>
				<h2 className="fw-bold">Torneos y Eventos Gamer</h2>
				<p className="text-secondary mb-0">
					Participa en competencias amistosas, revisa fechas y reserva tu lugar con un clic.
				</p>
				<Badge bg="secondary" className="mt-3">
					{EVENTOS.length} eventos disponibles
				</Badge>
			</div>

			<Row className="g-4">
				{EVENTOS.map((evento) => {
					const estaAnotado = inscritos.includes(evento.id);

					return (
						<Col key={evento.id} xs={12} sm={6} lg={4}>
							<Card className="tarjeta-juego h-100">
								<Card.Body className="d-flex flex-column">
									<div className="d-flex justify-content-between align-items-center mb-3">
										<Badge bg="warning" text="dark">
											Evento gamer
										</Badge>
										<Badge bg={estaAnotado ? 'success' : 'secondary'}>
											{estaAnotado ? 'Inscrito' : 'Disponible'}
										</Badge>
									</div>

									<Card.Title>{evento.nombre}</Card.Title>

									<div className="mb-3">
										<p className="mb-2">
											<strong>Fecha:</strong> {evento.fecha}
										</p>
										<p className="mb-2">
											<strong>Modalidad:</strong> {evento.modalidad}
										</p>
										<p className="mb-2">
											<strong>Premio:</strong>
										</p>
										<Badge bg="success" className="text-wrap">
											{evento.premio}
										</Badge>
									</div>

									<div className="mt-auto pt-3">
										<p className="text-secondary mb-3">
											<strong>Cupos:</strong> {evento.cupos}
										</p>
										<Button
											className="w-100"
											variant={estaAnotado ? 'outline-secondary' : 'warning'}
											onClick={() => alternarInscripcion(evento.id)}
										>
											{estaAnotado ? 'Cancelar inscripción' : 'Inscribirse'}
										</Button>
									</div>
								</Card.Body>
							</Card>
						</Col>
					);
				})}
			</Row>
		</Container>
	);
}

export default ComunidadEventos;
