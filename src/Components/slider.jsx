import Carousel from "react-bootstrap/Carousel";

function Slider() {
  return (
    <Carousel fade controls={true} indicators={true} interval={3000}>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://m.media-amazon.com/images/I/71qid7QFWJL._SX3000_.jpg"
          alt="Slide 1"
          style={{ height: "400px", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://m.media-amazon.com/images/I/61P7hqIHrdL._SX3000_.jpg"
          alt="Slide 2"
          style={{ height: "400px", objectFit: "cover" }}
        />
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://m.media-amazon.com/images/I/61DUO0NqyyL._SX3000_.jpg"
          alt="Slide 3"
          style={{ height: "400px", objectFit: "cover" }}
        />
      </Carousel.Item>
    </Carousel>
  );
}

export default Slider;
