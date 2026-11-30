import Table from 'react-bootstrap/Table';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';

const JUEGOS_PS = [
  { id: 1, titulo: 'Marvel’s Spider-Man 2', consola: 'PS5', funciones: 'DualSense Háptico · Ray Tracing', precio: '$69.99', stock: 'Disponible' },
  { id: 2, titulo: 'Ghost of Tsushima Director’s Cut', consola: 'PS5 / PS4', funciones: '60 FPS · Audio 3D', precio: '$49.99', stock: 'Disponible' },
  { id: 3, titulo: 'Horizon Forbidden West', consola: 'PS5 / PS4', funciones: 'Gatillos Adaptativos · 4K', precio: '$39.99', stock: 'Oferta' },
  { id: 4, titulo: 'Ratchet & Clank: Una Dimensión Aparte', consola: 'PS5', funciones: 'Carga Instantánea SSD', precio: '$44.99', stock: 'Disponible' },
  { id: 5, titulo: 'Gran Turismo 7', consola: 'PS5 / PS4', funciones: 'Soporte VR2 · 120 Hz', precio: '$59.99', stock: 'Top PS' },
];

function PlataformaPS() {
  return (
    <div className="container mt-4 mb-5">
      <div
        className="p-4 rounded text-white mb-4"
        style={{ background: 'linear-gradient(135deg, #003791 0%, #0070cc 100%)' }}
      >
        <h1 className="fw-bold mb-1">PlayStation Store</h1>
        <p className="mb-0">
          Exclusivos de consola, compatibilidad con DualSense y ediciones digitales PS5 / PS4.
        </p>
      </div>

      <Table bordered hover responsive className="align-middle bg-white">
        <thead className="table-primary">
          <tr>
            <th>#</th>
            <th>Título</th>
            <th>Consola</th>
            <th>Características PS</th>
            <th>Estado</th>
            <th>Precio</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {JUEGOS_PS.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td><strong>{item.titulo}</strong></td>
              <td><Badge bg="dark">{item.consola}</Badge></td>
              <td className="small">{item.funciones}</td>
              <td>
                <Badge bg={item.stock === 'Oferta' ? 'warning' : 'success'} text={item.stock === 'Oferta' ? 'dark' : 'white'}>
                  {item.stock}
                </Badge>
              </td>
              <td><strong>{item.precio}</strong></td>
              <td>
                <Button size="sm" variant="primary">Comprar</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default PlataformaPS;