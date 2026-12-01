import ListGroup from 'react-bootstrap/ListGroup';
import Badge from 'react-bootstrap/Badge';

const JUEGOS_NINTENDO = [
  { 
    id: 1, 
    titulo: 'Super Mario Bros. Wonder', 
    jugadores: '1 - 4 jugadores', 
    estilo: 'Modo TV / Portátil / Semiportátil', 
    precio: '$59.99',
    imagen: 'https://i.pinimg.com/1200x/4b/e2/31/4be231db0241349f1f9ad5554e9928f7.jpg' 
  },
  { 
    id: 2, 
    titulo: 'Metroid Prime Remastered', 
    jugadores: '1 jugador', 
    estilo: '60 FPS · Controles de movimiento', 
    precio: '$39.99',
    imagen: 'https://i.pinimg.com/736x/b7/73/a6/b773a632fd8fd3709b5bf5c942c52658.jpg' 
  },
  { 
    id: 3, 
    titulo: 'Animal Crossing: New Horizons', 
    jugadores: '1 - 8 jugadores', 
    estilo: 'Multijugador local y en línea', 
    precio: '$59.99',
    imagen: 'https://i.pinimg.com/1200x/1f/21/e9/1f21e98b78d0a669386f25889c84f99d.jpg' 
  },
  { 
    id: 4, 
    titulo: 'Splatoon 3', 
    jugadores: '1 - 8 jugadores', 
    estilo: 'Batallas territoriales 4v4', 
    precio: '$59.99',
    imagen: 'https://i.pinimg.com/1200x/27/27/0a/27270af6887806419bc7a7c58e8f3da4.jpg' 
  },
];

function PlataformaNintendo() {
  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded bg-danger text-white mb-4">
        <h1 className="fw-bold mb-1">Nintendo Switch</h1>
        <p className="mb-0">
          Juega en casa o llévalo a donde vayas con títulos pensados para modo portátil y multijugador local.
        </p>
      </div>

      <ListGroup as="ol" numbered className="d-flex flex-column gap-3">
        {JUEGOS_NINTENDO.map((juego) => (
          <ListGroup.Item
            as="li"
            key={juego.id}
            className="border rounded p-3 d-flex justify-content-between align-items-center flex-wrap gap-2 bg-light shadow-sm"
          >
            <div className="d-flex align-items-center gap-3">
              {juego.imagen && (
                <img
                  src={juego.imagen}
                  alt={juego.titulo}
                  className="rounded flex-shrink-0"
                  style={{ width: '55px', height: '75px', objectFit: 'cover' }}
                />
              )}
              <div>
                <h5 className="mb-1 fw-bold fs-6">{juego.titulo}</h5>
                <span className="text-muted small d-block">{juego.estilo}</span>
                <span className="badge text-bg-light border mt-1">{juego.jugadores}</span>
              </div>
            </div>

            <div className="d-flex align-items-center">
              <Badge bg="danger" pill className="fs-6 px-3 py-2">
                {juego.precio}
              </Badge>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default PlataformaNintendo;