import Table from 'react-bootstrap/Table';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Placeholder from 'react-bootstrap/Placeholder';
import ListGroup from 'react-bootstrap/ListGroup';

function TablaHome() {
  return (
    <Table striped bordered hover>
      <thead>
        <tr>
          <th>Adios</th>
          <th>Hola</th>
          <th>Buenas</th>
          <th>Goodbye</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>
            <ListGroup>
              <ListGroup.Item>Link 1</ListGroup.Item>
              <ListGroup.Item>Link 2</ListGroup.Item>
            </ListGroup>
          </td>
          <td>
            b
          </td>
          <td>@mdo</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Jacob</td>
          <td>
            <ListGroup>
              <ListGroup.Item>Link 3</ListGroup.Item>
              <ListGroup.Item>Link 4</ListGroup.Item>
            </ListGroup>
          </td>
          <td>
            a
          </td>
        </tr>
        <tr>
          <td>
            <ListGroup>
              <ListGroup.Item>Link 5</ListGroup.Item>
              <ListGroup.Item>Link 6</ListGroup.Item>
            </ListGroup>
          </td>
          <td colSpan={2}>Larry the Bird</td>
          <td>@twitter</td>
        </tr>
      </tbody>
    </Table>
  );
}

function PlaceholderCard() {
  return (
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src="holder.js/100px180" />
      <Card.Body>
        <Placeholder as={Card.Title} animation="glow">
          <Placeholder xs={6} />
        </Placeholder>
        <Placeholder as={Card.Text} animation="glow">
          <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
          <Placeholder xs={6} /> <Placeholder xs={8} />
        </Placeholder>
        <Placeholder.Button variant="primary" xs={6} />
      </Card.Body>
    </Card>
  );
}

function Home() {
  return (
    <div className="container mt-4">
      <h1>Inicio</h1>
      <p>Bienvenido a la página principal.</p>

      <TablaHome />

      <div className="d-flex justify-content-around flex-wrap gap-3 mt-4 mb-4">
        <Card style={{ width: '18rem' }}>
          <Card.Img variant="top" src="holder.js/100px180" />
          <Card.Body>
            <Card.Title>Card Title</Card.Title>
            <Card.Text>
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </Card.Text>
            <Button variant="primary">Go somewhere</Button>
          </Card.Body>
        </Card>

        <PlaceholderCard />
      </div>
    </div>
  );
}

export default Home;