import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Badge from 'react-bootstrap/Badge';
import Form from 'react-bootstrap/Form';

const HILOS_INICIALES = [
  {
    id: 1,
    autor: 'Marco_RPG',
    etiqueta: 'RPG',
    titulo: '¿Cuál es el mejor sistema de combate por turnos de los últimos años?',
    resumen: 'Debatimos sobre mecánicas de ritmo, debilidades elementales y duración de campañas.',
    likes: 18,
  },
  {
    id: 2,
    autor: 'ValeFPS',
    etiqueta: 'PC / FPS',
    titulo: 'Configuración gráfica para mantener 144 FPS estables en shooters',
    resumen: 'Compartan qué ajustes bajan primero sin perder visibilidad de enemigos en mapas amplios.',
    likes: 24,
  },
  {
    id: 3,
    autor: 'NintenFan',
    etiqueta: 'Multijugador',
    titulo: 'Top 5 juegos para jugar en sofá con amigos el fin de semana',
    resumen: 'Carreras, fiestas y cooperativos locales fáciles de aprender en 5 minutos.',
    likes: 15,
  },
];

function ComunidadForo() {
  const [hilos, setHilos] = useState(HILOS_INICIALES);
  const [nuevoTitulo, setNuevoTitulo] = useState('');
  const [nuevoResumen, setNuevoResumen] = useState('');

  const darLike = (id) => {
    setHilos((prev) =>
      prev.map((h) => (h.id === id ? { ...h, likes: h.likes + 1 } : h))
    );
  };

  const agregarHilo = (e) => {
    e.preventDefault();
    if (!nuevoTitulo.trim() || !nuevoResumen.trim()) return;
    const nuevo = {
      id: Date.now(),
      autor: 'JugadorInvitado',
      etiqueta: 'Debate',
      titulo: nuevoTitulo.trim(),
      resumen: nuevoResumen.trim(),
      likes: 1,
    };
    setHilos([nuevo, ...hilos]);
    setNuevoTitulo('');
    setNuevoResumen('');
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="p-4 rounded bg-light border mb-4">
        <Badge bg="dark" className="mb-2">COMUNIDAD · FORO</Badge>
        <h1 className="mb-1">Foro de Jugadores</h1>
        <p className="text-muted mb-0">
          Comparte opiniones, pide recomendaciones y vota los temas más útiles de la comunidad.
        </p>
      </div>

      <Form onSubmit={agregarHilo} className="border rounded p-3 mb-4 bg-white">
        <h5 className="mb-3">Publicar nuevo tema</h5>
        <div className="row g-2">
          <div className="col-md-5">
            <Form.Control
              type="text"
              placeholder="Título del debate..."
              value={nuevoTitulo}
              onChange={(e) => setNuevoTitulo(e.target.value)}
            />
          </div>
          <div className="col-md-5">
            <Form.Control
              type="text"
              placeholder="Escribe tu comentario o pregunta..."
              value={nuevoResumen}
              onChange={(e) => setNuevoResumen(e.target.value)}
            />
          </div>
          <div className="col-md-2 d-grid">
            <Button type="submit" variant="dark">Publicar</Button>
          </div>
        </div>
      </Form>

      <div className="d-flex flex-column gap-3">
        {hilos.map((hilo) => (
          <div key={hilo.id} className="border rounded p-3 bg-white shadow-sm">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="small text-muted">
                Por <strong>{hilo.autor}</strong>
              </span>
              <Badge bg="secondary">{hilo.etiqueta}</Badge>
            </div>
            <h5 className="mb-1">{hilo.titulo}</h5>
            <p className="text-secondary small mb-3">{hilo.resumen}</p>
            <Button
              size="sm"
              variant="outline-danger"
              onClick={() => darLike(hilo.id)}
            >
              ♥ Me gusta ({hilo.likes})
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ComunidadForo;