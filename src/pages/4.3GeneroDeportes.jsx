import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';

const JUEGOS_DEPORTES = [
  {
    id: 1,
    titulo: 'EA Sports FC 26',
    deporte: 'Fútbol',
    modos: 'Carrera · Ultimate · 1v1 Local',
    precio: '$69.99',
  },
  {
    id: 2,
    titulo: 'NBA 2K26',
    deporte: 'Baloncesto',
    modos: 'Mi Carrera · Parque · Liga',
    precio: '$69.99',
  },
  {
    id: 3,
    titulo: 'F1 25',
    deporte: 'Automovilismo',
    modos: 'Campeonato · Contrarreloj · Multijugador',
    precio: '$59.99',
  },
  {
    id: 4,
    titulo: 'TopSpin 2K25',
    deporte: 'Tenis',
    modos: 'Grand Slam · Exhibición · Online',
    precio: '$49.99',
  },
];

function GeneroDeportes() {
  const [favorito, setFavorito] = useState('EA Sports FC 26');

  return (
    <div className="container mt-4 mb-5">
      <div className="border-start border-4 border-success ps-3 mb-4">
        <h1 className="mb-1">Deportes y Competencia</h1>
        <p className="text-muted mb-0">
          Torneos, modos carrera y partidas rápidas con amigos. Destacado actual: <strong>{favorito}</strong>.
        </p>
      </div>

      <div className="row g-3">
        {JUEGOS_DEPORTES.map((item) => {
          const esDestacado = favorito === item.titulo;
          return (
            <div className="col-md-6" key={item.id}>
              <div
                className={`p-4 rounded border ${
                  esDestacado ? 'border-success bg-light' : 'bg-white'
                }`}
              >
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Badge bg="success">{item.deporte}</Badge>
                  <span className="fw-bold fs-5">{item.precio}</span>
                </div>
                <h4 className="mb-1">{item.titulo}</h4>
                <p className="text-muted small mb-3">{item.modos}</p>
                <Button
                  size="sm"
                  variant={esDestacado ? 'success' : 'outline-success'}
                  onClick={() => setFavorito(item.titulo)}
                >
                  {esDestacado ? 'Marcado como favorito' : 'Marcar favorito'}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GeneroDeportes;