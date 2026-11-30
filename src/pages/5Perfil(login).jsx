import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';

function Perfil() {
  const [modo, setModo] = useState('login'); // 'login' | 'registro'
  const [usuario, setUsuario] = useState('');
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState(null);

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (!correo.trim() || !password.trim() || (modo === 'registro' && !usuario.trim())) {
      setMensaje({ tipo: 'danger', texto: 'Completa todos los campos obligatorios antes de continuar.' });
      return;
    }
    setMensaje({
      tipo: 'success',
      texto:
        modo === 'login'
          ? `Sesión iniciada como ${correo}. ¡Bienvenido a PixelVault Store!`
          : `Cuenta creada para ${usuario} (${correo}). Ya puedes armar tu biblioteca.`,
    });
    setPassword('');
  };

  return (
    <div className="container mt-4 mb-5" style={{ maxWidth: '540px' }}>
      <Card className="shadow-sm">
        <Card.Body className="p-4">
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

          <h2 className="h4 mb-3">
            {modo === 'login' ? 'Acceso a tu Perfil Gamer' : 'Crear Cuenta Nueva'}
          </h2>

          {mensaje && (
            <Alert variant={mensaje.tipo} dismissible onClose={() => setMensaje(null)}>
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
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="campoPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control
                type="password"
                placeholder="Mínimo 6 caracteres"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Form.Group>

            <Button type="submit" variant={modo === 'login' ? 'dark' : 'primary'} className="w-100">
              {modo === 'login' ? 'Entrar' : 'Registrarme'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Perfil;