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
    imagen: 'https://i.pinimg.com/736x/a0/83/cf/a083cf53dc00c9b3333c5c52503c04bf.jpg',
  },
  {
    id: 2,
    titulo: 'NBA 2K26',
    deporte: 'Baloncesto',
    modos: 'Mi Carrera · Parque · Liga',
    precio: '$69.99',
    imagen: 'https://i.pinimg.com/1200x/bd/29/90/bd2990f708747c64458876afb5fc4b12.jpg',
  },
  {
    id: 3,
    titulo: 'F1 25',
    deporte: 'Automovilismo',
    modos: 'Campeonato · Contrarreloj · Multijugador',
    precio: '$59.99',
    imagen: 'https://i.pinimg.com/736x/30/55/82/3055829a42b853c1394172f3bd37c8ea.jpg',
  },
  {
    id: 4,
    titulo: 'TopSpin 2K25',
    deporte: 'Tenis',
    modos: 'Grand Slam · Exhibición · Online',
    precio: '$49.99',
    imagen: 'https://i.pinimg.com/236x/bb/a0/09/bba009cd8733acbaf3c4cc955f21600a.jpg',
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
                className={`p-4 rounded border h-100 d-flex flex-column justify-content-between ${
                  esDestacado ? 'border-success bg-light' : 'bg-white'
                }`}
              >
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <Badge bg="success">{item.deporte}</Badge>
                    <span className="fw-bold fs-5">{item.precio}</span>
                  </div>

                  <div className="d-flex align-items-start gap-3 my-3">
                    {item.imagen && (
                      <img
                        src={item.imagen}
                        alt={item.titulo}
                        className="rounded flex-shrink-0"
                        style={{ width: '55px', height: '75px', objectFit: 'cover' }}
                      />
                    )}
                    <div>
                      <h4 className="mb-1 fs-5">{item.titulo}</h4>
                      <p className="text-muted small mb-0">{item.modos}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-3">
                  <Button
                    size="sm"
                    variant={esDestacado ? 'success' : 'outline-success'}
                    onClick={() => setFavorito(item.titulo)}
                  >
                    {esDestacado ? 'Marcado como favorito' : 'Marcar favorito'}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GeneroDeportes;