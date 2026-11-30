import { useState } from 'react';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import Table from 'react-bootstrap/Table';

const EVENTOS = [
  {
    id: 1,
    nombre: 'Copa Universitaria de Carreras',
    fecha: '12 Dic 2026',
    modalidad: '1v1 / Contrarreloj',
    premio: '$150 en tarjetas regalo',
    cupos: '14 / 32',
  },
  {
    id: 2,
    nombre: 'Torneo Nocturno de Shooters',
    fecha: '18 Dic 2026',
    modalidad: 'Equipos de 3 (PC)',
    premio: 'Pack Periféricos Gamer',
    cupos: '21 / 24',
  },
  {
    id: 3,
    nombre: 'Maratón de Speedrun RPG',
    fecha: '27 Dic 2026',
    modalidad: 'Categoría Any%',
    premio: 'Insignia + Juego a elección',
    cupos: '9 / 20',
  },
];

function ComunidadEventos() {
  const [inscritos, setInscritos] = useState([]);

  const alternarInscripcion = (id) => {
    setInscritos((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="container mt-4 mb-5">
      <div
        className="p-4 rounded text-white mb-4"
        style={{ background: 'linear-gradient(135deg, #212529 0%, #495057 100%)' }}
      >
        <Badge bg="warning" text="dark" className="mb-2">COMUNIDAD · EVENTOS</Badge>
        <h1 className="fw-bold mb-1">Torneos y Eventos Gamer</h1>
        <p className="mb-0">
          Participa en competencias amistosas, revisa fechas y reserva tu lugar con un clic.
        </p>
      </div>

      <Table bordered hover responsive className="align-middle bg-white">
        <thead className="table-dark">
          <tr>
            <th>Evento</th>
            <th>Fecha</th>
            <th>Modalidad</th>
            <th>Premio</th>
            <th>Cupos</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {EVENTOS.map((ev) => {
            const estaAnotado = inscritos.includes(ev.id);
            return (
              <tr key={ev.id}>
                <td><strong>{ev.nombre}</strong></td>
                <td>{ev.fecha}</td>
                <td>{ev.modalidad}</td>
                <td><Badge bg="success">{ev.premio}</Badge></td>
                <td>{ev.cupos}</td>
                <td>
                  <Button
                    size="sm"
                    variant={estaAnotado ? 'secondary' : 'primary'}
                    onClick={() => alternarInscripcion(ev.id)}
                  >
                    {estaAnotado ? 'Inscrito (Cancelar)' : 'Inscribirse'}
                  </Button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
}

export default ComunidadEventos;