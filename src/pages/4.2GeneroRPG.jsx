import Table from 'react-bootstrap/Table';
import Badge from 'react-bootstrap/Badge';

const JUEGOS_RPG = [
  { id: 1, titulo: 'Persona 5 Royal', sistema: 'Por turnos + Fusión', duracion: '100+ hrs', precio: '$59.99', enfoque: 'Historia social y mazmorras' },
  { id: 2, titulo: 'Cyberpunk 2077', sistema: 'RPG en primera persona', duracion: '60 - 90 hrs', precio: '$49.99', enfoque: 'Ciudad abierta e implantes' },
  { id: 3, titulo: 'Final Fantasy VII Remake', sistema: 'Acción táctica ATB', duracion: '40 - 65 hrs', precio: '$49.99', enfoque: 'Escuadrón y materias' },
  { id: 4, titulo: 'Sea of Stars', sistema: 'RPG clásico por turnos', duracion: '30 - 40 hrs', precio: '$34.99', enfoque: 'Aventura retro y sincronía' },
];

function GeneroRPG() {
  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded mb-4 text-white bg-primary">
        <h1 className="fw-bold mb-1">RPG y Rol</h1>
        <p className="mb-0">
          Mundos amplios, progresión de personajes, decisiones de historia y largas campañas.
        </p>
      </div>

      <Table striped hover bordered responsive>
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Título RPG</th>
            <th>Sistema</th>
            <th>Enfoque</th>
            <th>Duración</th>
            <th>Precio</th>
          </tr>
        </thead>
        <tbody>
          {JUEGOS_RPG.map((rpg) => (
            <tr key={rpg.id}>
              <td>{rpg.id}</td>
              <td><strong>{rpg.titulo}</strong></td>
              <td>{rpg.sistema}</td>
              <td className="small text-muted">{rpg.enfoque}</td>
              <td><Badge bg="info" text="dark">{rpg.duracion}</Badge></td>
              <td><strong>{rpg.precio}</strong></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default GeneroRPG;