import "bootstrap/dist/css/bootstrap.min.css";

import { Container, Row } from "react-bootstrap";
import SingleBook from "./SingleBook";

function BookList(lista) {
  console.log(lista);

  return (
    <Container className="m-0 mw-100">
      <Row className="g-3 gap-3 justify-content-center">
        {lista.libri.map((libro) => {
          return <SingleBook price={libro.price} title={libro.title} img={libro.img} />;
        })}
      </Row>
    </Container>
  );
}

export default BookList;
