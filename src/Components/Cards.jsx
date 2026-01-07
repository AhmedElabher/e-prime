import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import { Link } from "react-router-dom";
import "../CSS/Cards.css";
import Rating from "./rating";
import { useContext } from "react";
import { CartContext } from "./CartContext";
function Cards(props) {
  const { product } = props;
  const { addToCart } = useContext(CartContext);
  return (
    <Card style={{ width: "18rem" }}>
      <Link to={`/product/${product.id}`}>
        <Card.Img variant="top" src={product.thumbnail} />
      </Link>

      <Card.Body>
        <Card.Title className="title">
          {product.title.substring(0, 15)}
        </Card.Title>
        <Card.Text className="description">
          {product.description.substring(0, 50)}
        </Card.Text>
        <p className="p">
          Warranty Information : {product.warrantyInformation}
        </p>
        <Rating value={product.rating} />
        <p>{product.rating} / 5</p>
        <div className="d-flex justify-content-between align-items-center p-1">
          <Button variant="primary" onClick={() => addToCart(product)}>
            Add to Cart
          </Button>

          <p className="m-0">${product.price}</p>
        </div>
      </Card.Body>
    </Card>
  );
}

export default Cards;
