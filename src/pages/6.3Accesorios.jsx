import { useState } from 'react';
import { Container, Row, Col, Card, Badge, Button, Modal } from 'react-bootstrap';
import { useCarrito } from '../components/CarritoContext';
 
const ACCESORIOS = [
    {
        id: 1,
        nombre: 'Control Inalámbrico Pro',
        tipo: 'Mandos',
        precio: 59.99,
        detalle: 'Batería de 30 hrs · Triggers ajustables · USB-C',
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgWVnIu_H-gBxftjiJlM-ekh7gdzmqEwh5xnw_mYec6sLK5EcqWRJqm3Yj&s=10',
        descripcion: 'Control inalámbrico diseñado para ofrecer comodidad y precisión durante largas sesiones de juego.'
    },
    {
        id: 2,
        nombre: 'Audífonos Gamer Surround 7.1',
        tipo: 'Audio',
        precio: 44.99,
        detalle: 'Micrófono desmontable · Almohadillas transpirables',
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaVLB6xSEnkLjjW6m_0TWykTv2crIpgN96BmKA6xDZe5FW3IH_e9OBZrmr&s=10%27',
        descripcion: 'Audífonos gamer con sonido envolvente, micrófono desmontable y almohadillas cómodas.'
    },
    {
        id: 3,
        nombre: 'Teclado Mecánico Compacto 65%',
        tipo: 'Periféricos',
        precio: 64.99,
        detalle: 'Switches táctiles · Retroiluminación RGB · Cable mallado',
        imagen: 'https://m.media-amazon.com/images/I/71+FNDI7xtL._AC_UF894,1000_QL80_.jpg',
        descripcion: 'Teclado mecánico compacto con switches táctiles, iluminación RGB y conexión mediante cable mallado.'
    },
    {
        id: 4,
        nombre: 'Mouse Óptico Ultraligero 16000 DPI',
        tipo: 'Periféricos',
        precio: 34.99,
        detalle: '6 botones programables · Deslizamiento rápido',
        imagen: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUfZsppInqArQQwjRgAHTbGIsh3ZEyy810j8eGZ_r5zkNS95BHry2RCWzG&s=10%27',
        descripcion: 'Mouse óptico ultraligero con alta sensibilidad, seis botones programables y deslizamiento rápido.'
    }
];
 
function Accesorios() {
    const [accesorioSeleccionado, setAccesorioSeleccionado] = useState(null);
    const { agregarAlCarrito } = useCarrito();
 
    return (
        <Container className="py-4">
            <div className="encabezado-plataforma mb-4">
                <h2 className="fw-bold">Accesorios y Periféricos</h2>
                <p className="text-secondary mb-0">
                    Mandos, audio, teclados y ratones para mejorar tu experiencia de juego.
                </p>
                <Badge bg="secondary" className="mt-3">
                    {ACCESORIOS.length} productos disponibles
                </Badge>
            </div>
 
            <Row className="g-4">
                {ACCESORIOS.map((accesorio) => (
                    <Col key={accesorio.id} xs={12} sm={6} lg={4}>
                        <Card className="tarjeta-juego h-100">
                            <Card.Img
                                variant="top"
                                src={accesorio.imagen}
                                alt={accesorio.nombre}
                                className="imagen-juego"
                            />
                            <Card.Body className="d-flex flex-column">
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <Badge bg="info" text="dark">
                                        {accesorio.tipo}
                                    </Badge>
                                </div>
 
                                <Card.Title>{accesorio.nombre}</Card.Title>
                                <Card.Text className="text-secondary">
                                    {accesorio.detalle}
                                </Card.Text>
 
                                <div className="mt-auto">
                                    <h5 className="precio-juego">
                                        ${accesorio.precio.toFixed(2)}
                                    </h5>
 
                                    <div className="d-grid gap-2">
                                        <Button
                                            variant="outline-dark"
                                            onClick={() => setAccesorioSeleccionado(accesorio)}
                                        >
                                            Ver detalles
                                        </Button>
                                        <Button
                                            variant="dark"
                                            onClick={() => agregarAlCarrito(accesorio, 'Accesorios')}
                                        >
                                            Añadir al carrito
                                        </Button>
                                    </div>
                                </div>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
 
            <Modal
                show={accesorioSeleccionado !== null}
                onHide={() => setAccesorioSeleccionado(null)}
                centered
                contentClassName="modal-juego"
            >
                {accesorioSeleccionado && (
                    <>
                        <Modal.Header closeButton>
                            <Modal.Title>{accesorioSeleccionado.nombre}</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <img
                                src={accesorioSeleccionado.imagen}
                                alt={accesorioSeleccionado.nombre}
                                className="w-100 rounded mb-3"
                            />
                            <Badge bg="info" text="dark" className="mb-3">
                                {accesorioSeleccionado.tipo}
                            </Badge>
                            <p>{accesorioSeleccionado.descripcion}</p>
                            <p><strong>Características:</strong> {accesorioSeleccionado.detalle}</p>
                            <h5 className="precio-juego">
                                Precio: ${accesorioSeleccionado.precio.toFixed(2)}
                            </h5>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button
                                variant="secondary"
                                onClick={() => setAccesorioSeleccionado(null)}
                            >
                                Cerrar
                            </Button>
                            <Button
                                variant="dark"
                                onClick={() => {
                                    agregarAlCarrito(accesorioSeleccionado, 'Accesorios');
                                    setAccesorioSeleccionado(null);
                                }}
                            >
                                Añadir al carrito
                            </Button>
                        </Modal.Footer>
                    </>
                )}
            </Modal>
        </Container>
    );
}
 
export default Accesorios;