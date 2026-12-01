import { useState } from 'react';
import Alert from 'react-bootstrap/Alert';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';

const JUEGOS_TERROR = [
  { 
    id: 1, 
    titulo: 'Resident Evil 4 Remake', 
    tension: 'Alta', 
    estilo: 'Survival Horror · Acción', 
    precio: '$39.99',
    imagen: 'https://i.pinimg.com/236x/4e/e4/87/4ee487d403e72b09df120c5dcf7c13a7.jpg' 
  },
  { 
    id: 2, 
    titulo: 'Silent Hill 2 Remake', 
    tension: 'Extrema', 
    estilo: 'Terror Psicológico · Niebla', 
    precio: '$69.99',
    imagen: 'https://i.pinimg.com/736x/ab/47/6d/ab476dc7df713531cce9bef7c096ef6a.jpg' 
  },
  { 
    id: 3, 
    titulo: 'Outlast Trials', 
    tension: 'Alta', 
    estilo: 'Sigilo Cooperativo · Persecución', 
    precio: '$29.99',
    imagen: 'https://i.pinimg.com/1200x/c8/75/8f/c8758fd8305d652adbcb9ac598622bf9.jpg' 
  },
  { 
    id: 4, 
    titulo: 'Alan Wake 2', 
    tension: 'Moderada-Alta', 
    estilo: 'Thriller Sobrenatural · Investigación', 
    precio: '$49.99',
    imagen: 'https://i.pinimg.com/236x/d1/12/63/d11263cb12c21e5dfba2028277613d96.jpg' 
  },
];

function GeneroTerror() {
  const [mostrarTip, setMostrarTip] = useState(false);

  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded bg-dark text-white border border-secondary mb-4">
        <Badge bg="danger" className="mb-2">SUSPENSO Y TERROR</Badge>
        <h1 className="fw-bold mb-1">Zona de Terror</h1>
        <p className="text-secondary mb-3">
          Atmósferas oscuras, gestión de recursos, sigilo y sustos calculados.
        </p>
        <Button
          size="sm"
          variant="outline-warning"
          onClick={() => setMostrarTip(!mostrarTip)}
        >
          {mostrarTip ? 'Ocultar consejo' : 'Ver consejo para jugar'}
        </Button>

        {mostrarTip && (
          <Alert variant="warning" className="mt-3 mb-0 text-dark">
            Recomendación: juega con audífonos, en habitación con poca luz y guarda partida antes de entrar a zonas cerradas.
          </Alert>
        )}
      </div>

      <div className="row g-3">
        {JUEGOS_TERROR.map((juego) => (
          <div className="col-md-6" key={juego.id}>
            <div className="p-3 rounded bg-dark text-white border border-secondary h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="mb-0 fs-5">{juego.titulo}</h5>
                  <Badge bg="danger">Tensión: {juego.tension}</Badge>
                </div>

                <div className="d-flex align-items-start gap-3 my-3">
                  {juego.imagen && (
                    <img
                      src={juego.imagen}
                      alt={juego.titulo}
                      className="rounded flex-shrink-0"
                      style={{ width: '55px', height: '75px', objectFit: 'cover' }}
                    />
                  )}
                  <div>
                    <p className="text-secondary small mb-0">{juego.estilo}</p>
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-between align-items-center border-top border-secondary pt-2 mt-2">
                <strong className="text-warning">{juego.precio}</strong>
                <span className="small text-secondary">Disponible</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GeneroTerror;