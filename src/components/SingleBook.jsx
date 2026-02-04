import "bootstrap/dist/css/bootstrap.min.css";

import { Component } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

class SingleBook extends Component {
  state = {
    selected: false,
  };
  render() {
    const { img, title, price } = this.props;

    return (
      <Card
        className="p-0"
        style={{ width: "15%", border: this.state.selected ? "3px solid red" : "none" }}
      >
        <Card.Img
          className="object-fit-cover w-100"
          src={img}
          style={{ height: "18rem" }}
          onClick={() => this.setState({ selected: !this.state.selected })}
        />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>€{price}</Card.Text>
          <Button variant="primary">Acquista</Button>
        </Card.Body>
      </Card>
    );
  }
}
export default SingleBook;
