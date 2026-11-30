import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

const JUEGOS_ACCION = [
  { id: 1, titulo: 'Devil May Cry 5', estudio: 'Capcom', precio: '$29.99', ritmos: 'Hack & Slash · 60 FPS', imagen: 'https://picsum.photos/320/180?random=401' },
  { id: 2, titulo: 'DOOM Eternal', estudio: 'id Software', precio: '$39.99', ritmos: 'Shooter Rápido · Arena', imagen: 'https://picsum.photos/320/180?random=402' },
  { id: 3, titulo: 'Sekiro: Shadows Die Twice', estudio: 'FromSoftware', precio: '$59.99', ritmos: 'Combate Preciso · Jefes', imagen: 'https://picsum.photos/320/180?random=403' },
  { id: 4, titulo: 'Hi-Fi Rush', estudio: 'Tango Gameworks', precio: '$29.99', ritmos: 'Acción Rítmica · Cel-Shading', imagen: 'https://picsum.photos/320/180?random=404' },
];

function GeneroAccion() {
  const [busqueda, setBusqueda] = useState('');
  const [carritoCount, setCarritoCount] = useState(0);

  const filtrados = JUEGOS_ACCION.filter((j) =>
    j.titulo.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
        <div>
          <Badge bg="danger" className="mb-1">GÉNERO · ACCIÓN</Badge>
          <h1 className="mb-0">Juegos de Acción</h1>
        </div>
        <Badge bg="dark" className="p-2 fs-6">
          Seleccionados: {carritoCount}
        </Badge>
      </div>

      <Form.Control
        type="text"
        placeholder="Buscar juego de acción..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        className="mb-4"
      />

      <div className="row g-4">
        {filtrados.map((juego) => (
          <div className="col-md-6 col-lg-3" key={juego.id}>
            <Card className="h-100">
              <Card.Img
                src={juego.imagen}
                alt={juego.titulo}
                style={{ height: '150px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Card.Title className="fs-6 fw-bold">{juego.titulo}</Card.Title>
                <div className="small text-muted mb-2">{juego.estudio}</div>
                <div className="small mb-3">{juego.ritmos}</div>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <strong>{juego.precio}</strong>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => setCarritoCount((prev) => prev + 1)}
                  >
                    + Agregar
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GeneroAccion;