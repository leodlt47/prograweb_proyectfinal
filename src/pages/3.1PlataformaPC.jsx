import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import Alert from 'react-bootstrap/Alert';

const JUEGOS_PC = [
  {
    id: 1,
    titulo: 'Counter-Strike 2 Prime Pack',
    precio: '$14.99',
    categoria: 'Shooter Competitivo',
    ram: '16 GB RAM',
    almacenamiento: '85 GB SSD',
    imagen: 'https://i.pinimg.com/736x/7f/e2/e7/7fe2e72383990b6dfcc2f41eb5e79f50.jpg',
  },
  {
    id: 2,
    titulo: 'Baldur’s Gate III',
    precio: '$59.99',
    categoria: 'RPG Táctico',
    ram: '16 GB RAM',
    almacenamiento: '150 GB SSD',
    imagen: 'https://i.pinimg.com/736x/b2/eb/4d/b2eb4da34c552283bd51ca559b04335e.jpg',
  },
  {
    id: 3,
    titulo: 'Age of Empires IV: Anniversary',
    precio: '$39.99',
    categoria: 'Estrategia en Tiempo Real',
    ram: '16 GB RAM',
    almacenamiento: '90 GB SSD',
    imagen: 'https://i.pinimg.com/736x/14/53/84/14538490b1385f4db12dd980987fb5f5.jpg',
  },
  {
    id: 4,
    titulo: 'Terraria',
    precio: '$9.99',
    categoria: 'Sandbox / Aventura',
    ram: '4 GB RAM',
    almacenamiento: '500 MB',
    imagen: 'https://i.pinimg.com/1200x/e5/ac/42/e5ac42a1d10a9639056de3be59e185be.jpg',
  },
];

function PlataformaPC() {
  const [seleccionado, setSeleccionado] = useState(null);

  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded bg-dark text-white mb-4">
        <Badge bg="info" text="dark" className="mb-2">PLATAFORMA PC</Badge>
        <h1 className="mb-1">Catálogo PC Gaming</h1>
        <p className="text-light mb-0">
          Claves digitales, soporte para monitores ultrawide, DLSS/FSR y tasas de refresco altas.
        </p>
      </div>

      {seleccionado && (
        <Alert variant="success" dismissible onClose={() => setSeleccionado(null)}>
          Agregaste <strong>{seleccionado.titulo}</strong> ({seleccionado.precio}) a tu lista de compra para PC.
        </Alert>
      )}

      <div className="row g-4">
        {JUEGOS_PC.map((juego) => (
          <div className="col-md-6 col-lg-3" key={juego.id}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={juego.imagen}
                alt={juego.titulo}
                style={{ height: '150px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <span className="text-muted small">{juego.categoria}</span>
                <Card.Title className="mt-1 fs-6 fw-bold">{juego.titulo}</Card.Title>
                <ul className="list-unstyled small text-secondary mt-2 mb-3">
                  <li>Memoria: {juego.ram}</li>
                  <li>Espacio: {juego.almacenamiento}</li>
                </ul>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <strong className="text-primary">{juego.precio}</strong>
                  <Button
                    size="sm"
                    variant="outline-primary"
                    onClick={() => setSeleccionado(juego)}
                  >
                    Añadir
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

export default PlataformaPC;