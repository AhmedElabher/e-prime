import "../CSS/Landing.css";

import Discount from "../Images/modern.jpg";
import Cards from "./Cards";
import { TbClearAll } from "react-icons/tb";
import { AiOutlineArrowRight } from "react-icons/ai";
import Carousel from "react-bootstrap/Carousel";
import slide1 from "../Images/slide1.jpg";
import slide2 from "../Images/slide2.png";
import slide3 from "../Images/slide3.jpg";
import slide4 from "../Images/slide4.jpg";
import { useRef } from "react";

function Landing({ products, categories, GetProducts, GetProductsinCategory }) {
  const productsRef = useRef(null); // هنا الref

  const scrollToProducts = () => {
    productsRef.current.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="containers">
        <div className="sidebar">
          <ul className="sidebar-list">
            <li className="sidebar-item">
              <a
                href="All Products"
                onClick={(e) => {
                  e.preventDefault();
                  GetProducts();
                }}
              >
                <TbClearAll className="icon" /> All Products
              </a>
            </li>

            {Array.isArray(categories) &&
              categories.map((cat, index) => (
                <li key={index} className="sidebar-item">
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      GetProductsinCategory(cat.slug);
                    }}
                  >
                    <AiOutlineArrowRight className="icon" /> {cat.name}
                  </a>
                </li>
              ))}
          </ul>
        </div>
        <div className="image-side">
          <Carousel fade controls={true} indicators={true} interval={3000}>
            <Carousel.Item>
              <div className="slider-content">
                <img className="slider-img" src={slide1} alt="Slide 1" />
                <div className="slider-overlay">
                  <button className="slider-btn" onClick={scrollToProducts}>
                    Shop Now
                  </button>
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="slider-content">
                <img className="slider-img" src={slide2} alt="Slide 2" />
                <div className="slider-overlay">
                  <button className="slider-btn" onClick={scrollToProducts}>
                    Shop Now
                  </button>
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="slider-content">
                <img className="slider-img" src={slide3} alt="Slide 3" />
                <div className="slider-overlay">
                  <button className="slider-btn" onClick={scrollToProducts}>
                    Shop Now
                  </button>
                </div>
              </div>
            </Carousel.Item>
            <Carousel.Item>
              <div className="slider-contect">
                <img className="slider-img" src={slide4} alt="Slide 4" />
                <div className="slider-overlay">
                  <button className="slider-btn" onClick={scrollToProducts}>
                    Shop Now
                  </button>
                </div>
              </div>
            </Carousel.Item>
          </Carousel>
        </div>
        <div className="discount-side">
          <div className="discount-content">
            <img
              src={Discount}
              alt="Discount"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
            <div className="discount-overlay">
              <button className="discount-btn" onClick={scrollToProducts}>
                Shop Now
              </button>
            </div>
          </div>
        </div>
      </div>

      <h3 className="product-text" ref={productsRef}>
        OUR PRODUCTS
      </h3>
      <p className="products-p">Check our products now</p>

      <div className="cards">
        {products.map((product) => {
          return (
            <div
              className="collection d-flex justify-content-center flex-wrap gap-3"
              key={product.id}
            >
              <Cards product={product} />
            </div>
          );
        })}
      </div>
    </>
  );
}
export default Landing;
