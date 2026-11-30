import { useState } from 'react';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';

const ACCESORIOS = [
  {
    id: 1,
    nombre: 'Control Inalámbrico Pro',
    tipo: 'Mandos',
    precio: 59.99,
    detalle: 'Batería de 30 hrs · Triggers ajustables · USB-C',
    imagen: 'https://picsum.photos/320/180?random=701',
  },
  {
    id: 2,
    nombre: 'Audífonos Gamer Surround 7.1',
    tipo: 'Audio',
    precio: 44.99,
    detalle: 'Micrófono desmontable · Almohadillas transpirables',
    imagen: 'https://picsum.photos/320/180?random=702',
  },
  {
    id: 3,
    nombre: 'Teclado Mecánico Compacto 65%',
    tipo: 'Periféricos',
    precio: 64.99,
    detalle: 'Switches táctiles · Retroiluminación RGB · Cable mallado',
    imagen: 'https://picsum.photos/320/180?random=703',
  },
  {
    id: 4,
    nombre: 'Mouse Óptico Ultraligero 16000 DPI',
    tipo: 'Periféricos',
    precio: 34.99,
    detalle: '6 botones programables · Deslizamiento rápido',
    imagen: 'https://picsum.photos/320/180?random=704',
  },
];

function Accesorios() {
  const [carrito, setCarrito] = useState([]);

  const agregarAccesorio = (item) => {
    setCarrito((prev) => [...prev, item]);
  };

  const total = carrito.reduce((suma, prod) => suma + prod.precio, 0);

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 p-4 rounded bg-light border mb-4">
        <div>
          <h1 className="mb-1">Accesorios y Periféricos</h1>
          <p className="text-muted mb-0">
            Mandos, audio, teclados y ratones para mejorar tu experiencia de juego.
          </p>
        </div>

        <div className="text-end">
          <Badge bg="dark" className="p-2 fs-6">
            Artículos: {carrito.length} · Total: ${total.toFixed(2)}
          </Badge>
          {carrito.length > 0 && (
            <div className="mt-2">
              <Button
                size="sm"
                variant="outline-secondary"
                onClick={() => setCarrito([])}
              >
                Vaciar carrito
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="row g-4">
        {ACCESORIOS.map((acc) => (
          <div className="col-md-6 col-lg-3" key={acc.id}>
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={acc.imagen}
                alt={acc.nombre}
                style={{ height: '150px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <Badge bg="info" text="dark" className="align-self-start mb-2">
                  {acc.tipo}
                </Badge>
                <Card.Title className="fs-6 fw-bold">{acc.nombre}</Card.Title>
                <Card.Text className="small text-secondary">{acc.detalle}</Card.Text>
                <div className="mt-auto d-flex justify-content-between align-items-center pt-2">
                  <strong className="fs-6">${acc.precio.toFixed(2)}</strong>
                  <Button
                    size="sm"
                    variant="dark"
                    onClick={() => agregarAccesorio(acc)}
                  >
                    Agregar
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

export default Accesorios;