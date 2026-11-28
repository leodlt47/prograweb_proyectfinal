import Carousel from 'react-bootstrap/Carousel';

function CarruselImagenes() {
  const imagenes = [
    { id: 1, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKDShXjAAdExy_ZH1meI9bNaaRlHMuqAkNLg0QhIteuQ&s=10', alt: 'Imagen 1' },
    { id: 2, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShXCjaNtkpUJr9NifuOriWWo_4-8AcxWSx7iF1QkmU7g&s=10', alt: 'Imagen 2' },
    { id: 3, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXonpF01db7iGnxx_o47kPqe2wBYdvEvKlWF9iTz0arA&s=10', alt: 'Imagen 3' },
    { id: 4, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeqBCGMMwuhAuCOgTBAEgNoOU4FxTx-qaXZwNYWAhTIg&s=10', alt: 'Imagen 4' },
    { id: 5, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1R0_NdOcGOdN4JeVxdj29KBjKWKqn4Zr1zjx2c18otw&s=10', alt: 'Imagen 5' },
    { id: 6, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNETEvz39ZxswyuTMLJxmXUAwn-QEtuA3HhYxX7URlpQ&s=10', alt: 'Imagen 6' },
    { id: 7, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEg-pJmjvUc5AXS51mc81DYkuGIiiVPs4LwwuBLI08pw&s=10', alt: 'Imagen 7' },
    { id: 8, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjAcED0nQIk6PIPtKDRcs-_tu2K_uWzfOMtPkVQWHQ-A&s=10', alt: 'Imagen 8' },
    { id: 9, src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUUGDex9uXUN4-F9b8oXbUlLG7JgaNTS-YJLgOcsleWw&s=10', alt: 'Imagen 9' },
  ];

  return (
    <Carousel fade>
      {imagenes.map((img) => (
        <Carousel.Item key={img.id}>
          <img
            src={img.src}
            alt={img.alt}
            className="d-block w-100"
            style={{
              height: '420px',
              objectFit: 'cover',
            }}
          />
          <Carousel.Caption>
            <h3>{img.alt}</h3>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default CarruselImagenes;