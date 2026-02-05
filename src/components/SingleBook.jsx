import "bootstrap/dist/css/bootstrap.min.css";

import { Component } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import CommentArea from "./CommentArea";

class SingleBook extends Component {
  state = {
    selected: false,
  };

  render() {
    const { img, title, price, asin } = this.props;

    return (
      <Card
        className="p-0"
        style={{ width: "20%", border: this.state.selected ? "3px solid red" : "none" }}
        key={asin}
      >
        <Card.Img
          className="object-fit-cover w-100"
          src={img}
          style={{ height: "30rem" }}
          onClick={() => this.setState({ selected: !this.state.selected })}
        />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>€{price}</Card.Text>
          <Button variant="primary">Acquista</Button>
          {this.state.selected ? <CommentArea bookId={asin} /> : false}
        </Card.Body>
      </Card>
    );
  }
}
export default SingleBook;
