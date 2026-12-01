import Carousel from 'react-bootstrap/Carousel';

function CarruselImagenes() {
  const imagenes = [
    { id: 1, src: 'https://i.pinimg.com/236x/e4/ca/f8/e4caf87af9eeab6def6129a1047e083e.jpg', alt: 'Imagen 1' },
    { id: 2, src: 'https://i.pinimg.com/1200x/3c/be/f5/3cbef526f4646626539e7ee7e40980c0.jpg', alt: 'Imagen 2' },
    { id: 3, src: 'https://i.pinimg.com/736x/2c/2d/58/2c2d587e4a07ac31c212f1b7b52ba1b2.jpg', alt: 'Imagen 3' },
    { id: 4, src: 'https://i.pinimg.com/736x/d1/13/9b/d1139b1ee12965f315652a3eb970aa28.jpg', alt: 'Imagen 4' },
    { id: 5, src: 'https://i.pinimg.com/736x/df/ce/ce/dfcece6a6927a6f72d284b4f9a21cad2.jpg', alt: 'Imagen 5' },
    { id: 6, src: 'https://i.pinimg.com/736x/c3/de/f3/c3def341ab1e250b255c79f774ae3bb4.jpg', alt: 'Imagen 6' },
    { id: 7, src: 'https://i.pinimg.com/736x/1f/67/4a/1f674a8d2ab26b6c418711aa7b6e5544.jpg', alt: 'Imagen 7' },
    { id: 8, src: 'https://i.pinimg.com/736x/01/dc/99/01dc9969d6906ebf98268693c5787580.jpg', alt: 'Imagen 8' },
    { id: 9, src: 'https://i.pinimg.com/736x/9b/32/35/9b32354b3fdabca12922588b7a40db81.jpg', alt: 'Imagen 9' },
  ];

  return (
    <div className="container my-4">
      <Carousel fade className="shadow-lg rounded-4 overflow-hidden border border-secondary-subtle">
        {imagenes.map((img) => (
          <Carousel.Item key={img.id} interval={3500}>
            <div className="position-relative">
              <img
                src={img.src}
                alt={img.alt}
                className="d-block w-100"
                style={{
                  height: '440px',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  filter: 'brightness(0.84)',
                }}
              />
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0, 0, 0, 0.72) 0%, rgba(0, 0, 0, 0.12) 55%, rgba(0, 0, 0, 0) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            <Carousel.Caption className="pb-4">
              <span className="badge bg-dark bg-opacity-75 border border-light border-opacity-25 px-3 py-2 fs-6 fw-medium rounded-pill">
                {img.alt}
              </span>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}

export default CarruselImagenes;