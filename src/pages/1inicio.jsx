import { useState } from 'react';
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import ProgressBar from 'react-bootstrap/ProgressBar';

const JUEGOS_BIBLIOTECA = [
  {
    id: 1,
    titulo: 'The Witcher 3: Wild Hunt',
    plataforma: 'PC',
    horas: 84,
    progreso: 100,
    estado: 'Completado',
    portada: 'https://i.pinimg.com/1200x/2e/0b/dd/2e0bdd2a5ade81c7bbf84c0372f8ce66.jpg',
  },
  {
    id: 2,
    titulo: 'God of War Ragnarök',
    plataforma: 'PlayStation 5',
    horas: 32,
    progreso: 65,
    estado: 'Jugando',
    portada: 'https://i.pinimg.com/736x/81/b5/17/81b5173d54c13aeacc13a77a3ccb5612.jpg',
  },
  {
    id: 3,
    titulo: 'Forza Horizon 5',
    plataforma: 'Xbox Series X',
    horas: 19,
    progreso: 40,
    estado: 'Jugando',
    portada: 'https://i.pinimg.com/1200x/7f/93/80/7f9380b7e030851d4edbce9c51c49af8.jpg',
  },
  {
    id: 4,
    titulo: 'Zelda: Tears of the Kingdom',
    plataforma: 'Nintendo Switch',
    horas: 110,
    progreso: 100,
    estado: 'Completado',
    portada: 'https://i.pinimg.com/1200x/91/a8/62/91a8626adf47815328cc9d82b6e3de3a.jpg',
  },
];

function Biblioteca() {
  const [filtro, setFiltro] = useState('Todos');

  const juegosFiltrados =
    filtro === 'Todos'
      ? JUEGOS_BIBLIOTECA
      : JUEGOS_BIBLIOTECA.filter((j) => j.estado === filtro);

  const totalHoras = juegosFiltrados.reduce((acc, j) => acc + j.horas, 0);

  return (
    <div className="container mt-4 mb-5">
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2 border-bottom pb-3 mb-4">
        <div>
          <h1 className="mb-1">Mi Biblioteca de Juegos</h1>
          <p className="text-muted mb-0">
            Mostrando <strong>{juegosFiltrados.length}</strong> títulos ·{' '}
            <strong>{totalHoras} hrs</strong> registradas
          </p>
        </div>

        <div className="d-flex gap-2">
          {['Todos', 'Jugando', 'Completado'].map((opcion) => (
            <Button
              key={opcion}
              variant={filtro === opcion ? 'dark' : 'outline-dark'}
              size="sm"
              onClick={() => setFiltro(opcion)}
            >
              {opcion}
            </Button>
          ))}
        </div>
      </div>

      <div className="row g-3">
        {juegosFiltrados.map((juego) => (
          <div className="col-md-6" key={juego.id}>
            <div className="border rounded p-3 d-flex gap-3 align-items-center bg-light">
              <img
                src={juego.portada}
                alt={juego.titulo}
                style={{
                  width: '130px',
                  height: '85px',
                  objectFit: 'cover',
                  borderRadius: '6px',
                }}
              />
              <div className="flex-grow-1">
                <div className="d-flex justify-content-between align-items-start">
                  <h5 className="mb-1">{juego.titulo}</h5>
                  <Badge bg={juego.estado === 'Completado' ? 'primary' : 'success'}>
                    {juego.estado}
                  </Badge>
                </div>
                <div className="small text-muted mb-2">
                  {juego.plataforma} · {juego.horas} hrs jugadas
                </div>
                <ProgressBar
                  now={juego.progreso}
                  label={`${juego.progreso}%`}
                  variant={juego.progreso === 100 ? 'info' : 'success'}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Biblioteca;