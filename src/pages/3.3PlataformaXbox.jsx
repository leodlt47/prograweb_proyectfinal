import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Badge from 'react-bootstrap/Badge';

const XBOX_SERIES = [
  { 
    id: 1, 
    titulo: 'Halo Infinite (Campaña + Multijugador)', 
    modo: 'Smart Delivery · 120 FPS', 
    precio: '$59.99',
    imagen: 'https://i.pinimg.com/1200x/9a/0a/61/9a0a610277925af15604ac14664358f0.jpg' 
  },
  { 
    id: 2, 
    titulo: 'Starfield', 
    modo: 'Xbox Series X|S · 4K HDR', 
    precio: '$69.99',
    imagen: 'https://i.pinimg.com/736x/d8/74/83/d8748361ff065db4c825886b79006a3a.jpg' 
  },
  { 
    id: 3, 
    titulo: 'Gears 5', 
    modo: 'Optimizado Series X|S', 
    precio: '$29.99',
    imagen: 'https://i.pinimg.com/736x/e6/aa/5f/e6aa5f60c170063e752e6ebf63f35466.jpg' 
  },
];

const XBOX_RETRO = [
  { 
    id: 4, 
    titulo: 'Red Dead Redemption (Retrocompatible)', 
    modo: 'Resolución mejorada', 
    precio: '$24.99',
    imagen: 'https://i.pinimg.com/1200x/ce/fa/41/cefa415b76855644e75167d34bbed497.jpg' 
  },
  { 
    id: 5, 
    titulo: 'Left 4 Dead 2', 
    modo: 'Clásico cooperativo', 
    precio: '$14.99',
    imagen: 'https://i.pinimg.com/236x/fe/36/aa/fe36aad86a7779410ee108e81e783d02.jpg' 
  },
];

function PlataformaXbox() {
  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded bg-success text-white mb-4">
        <h1 className="fw-bold mb-1">Xbox &amp; Smart Delivery</h1>
        <p className="mb-0">
          Títulos optimizados para Xbox Series X|S y clásicos retrocompatibles en una sola sección.
        </p>
      </div>

      <Tabs defaultActiveKey="series" className="mb-3">
        <Tab eventKey="series" title="Series X|S (3)">
          <div className="d-flex flex-column gap-3">
            {XBOX_SERIES.map((juego) => (
              <div
                key={juego.id}
                className="border rounded p-3 d-flex justify-content-between align-items-center flex-wrap gap-2 bg-light"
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
                    <h5 className="mb-1">{juego.titulo}</h5>
                    <span className="text-muted small">{juego.modo}</span>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <Badge bg="success">{juego.precio}</Badge>
                </div>
              </div>
            ))}
          </div>
        </Tab>

        <Tab eventKey="retro" title="Retrocompatibles (2)">
          <div className="d-flex flex-column gap-3">
            {XBOX_RETRO.map((juego) => (
              <div
                key={juego.id}
                className="border rounded p-3 d-flex justify-content-between align-items-center flex-wrap gap-2 bg-light"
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
                    <h5 className="mb-1">{juego.titulo}</h5>
                    <span className="text-muted small">{juego.modo}</span>
                  </div>
                </div>
                <Badge bg="secondary">{juego.precio}</Badge>
              </div>
            ))}
          </div>
        </Tab>
      </Tabs>
    </div>
  );
}

export default PlataformaXbox;