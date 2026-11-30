import ListGroup from 'react-bootstrap/ListGroup';
import Badge from 'react-bootstrap/Badge';

const JUEGOS_NINTENDO = [
  { id: 1, titulo: 'Super Mario Bros. Wonder', jugadores: '1 - 4 jugadores', estilo: 'Modo TV / Portátil / Semiportátil', precio: '$59.99' },
  { id: 2, titulo: 'Metroid Prime Remastered', jugadores: '1 jugador', estilo: '60 FPS · Controles de movimiento', precio: '$39.99' },
  { id: 3, titulo: 'Animal Crossing: New Horizons', jugadores: '1 - 8 jugadores', estilo: 'Multijugador local y en línea', precio: '$59.99' },
  { id: 4, titulo: 'Splatoon 3', jugadores: '1 - 8 jugadores', estilo: 'Batallas territoriales 4v4', precio: '$59.99' },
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

      <ListGroup as="ol" numbered>
        {JUEGOS_NINTENDO.map((juego) => (
          <ListGroup.Item
            as="li"
            key={juego.id}
            className="d-flex justify-content-between align-items-start py-3"
          >
            <div className="ms-2 me-auto">
              <div className="fw-bold fs-6">{juego.titulo}</div>
              <div className="small text-muted">{juego.estilo}</div>
              <span className="badge text-bg-light border mt-1">{juego.jugadores}</span>
            </div>
            <Badge bg="danger" pill className="fs-6">
              {juego.precio}
            </Badge>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

export default PlataformaNintendo;