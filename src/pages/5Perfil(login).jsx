import { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert, Badge } from 'react-bootstrap';

function Perfil() {
	const [modo, setModo] = useState('login');
	const [usuario, setUsuario] = useState('');
	const [correo, setCorreo] = useState('');
	const [password, setPassword] = useState('');
	const [mensaje, setMensaje] = useState(null);

	const manejarEnvio = (e) => {
		e.preventDefault();

		if (!correo.trim() || !password.trim() || (modo === 'registro' && !usuario.trim())) {
			setMensaje({
				tipo: 'danger',
				texto: 'Completa todos los campos obligatorios antes de continuar.'
			});
			return;
		}

		if (password.length < 6) {
			setMensaje({
				tipo: 'danger',
				texto: 'La contraseña debe tener al menos 6 caracteres.'
			});
			return;
		}

		setMensaje({
			tipo: 'success',
			texto: modo === 'login'
				? `Sesión iniciada como ${correo}. ¡Bienvenido a PixelVault Store!`
				: `Cuenta creada para ${usuario} (${correo}). Ya puedes armar tu biblioteca.`
		});

		setPassword('');
	};

	return (
		<Container className="py-5">
			<Row className="justify-content-center">
				<Col xs={12} md={8} lg={6}>
					<Card className="tarjeta-juego shadow-sm">
						<Card.Body className="p-4 p-md-5">
							<div className="text-center mb-4">
								<Badge bg="secondary" className="mb-2">PIXELVAULT STORE</Badge>
								<h2 className="fw-bold">
									{modo === 'login' ? 'Acceso a tu Perfil Gamer' : 'Crear Cuenta Nueva'}
								</h2>
								<p className="text-secondary mb-0">
									{modo === 'login'
										? 'Inicia sesión para acceder a tu cuenta.'
										: 'Regístrate y comienza a crear tu biblioteca.'}
								</p>
							</div>

							<div className="d-flex gap-2 mb-4">
								<Button
									variant={modo === 'login' ? 'dark' : 'outline-dark'}
									className="w-50"
									onClick={() => {
										setModo('login');
										setMensaje(null);
									}}
								>
									Iniciar Sesión
								</Button>
								<Button
									variant={modo === 'registro' ? 'primary' : 'outline-primary'}
									className="w-50"
									onClick={() => {
										setModo('registro');
										setMensaje(null);
									}}
								>
									Registrarse
								</Button>
							</div>

							{mensaje && (
								<Alert
									variant={mensaje.tipo}
									dismissible
									onClose={() => setMensaje(null)}
								>
									{mensaje.texto}
								</Alert>
							)}

							<Form onSubmit={manejarEnvio}>
								{modo === 'registro' && (
									<Form.Group className="mb-3" controlId="campoUsuario">
										<Form.Label>Nombre de jugador (Gamertag)</Form.Label>
										<Form.Control
											type="text"
											placeholder="Ej. LeoGamer47"
											value={usuario}
											onChange={(e) => setUsuario(e.target.value)}
											required
										/>
									</Form.Group>
								)}

								<Form.Group className="mb-3" controlId="campoCorreo">
									<Form.Label>Correo electrónico</Form.Label>
									<Form.Control
										type="email"
										placeholder="jugador@correo.com"
										value={correo}
										onChange={(e) => setCorreo(e.target.value)}
										required
									/>
								</Form.Group>

								<Form.Group className="mb-4" controlId="campoPassword">
									<Form.Label>Contraseña</Form.Label>
									<Form.Control
										type="password"
										placeholder="Mínimo 6 caracteres"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										minLength={6}
										required
									/>
								</Form.Group>

								<Button
									type="submit"
									variant={modo === 'login' ? 'dark' : 'primary'}
									className="w-100"
								>
									{modo === 'login' ? 'Entrar' : 'Registrarme'}
								</Button>
							</Form>
						</Card.Body>
					</Card>
				</Col>
			</Row>
		</Container>
	);
}

export default Perfil;
