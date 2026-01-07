import { useEffect, useState } from "react";
import Cards from "./Cards";

function Products() {
  const api_url = "https://dummyjson.com/products";
  const [Product, setProduct] = useState([]);
  const Getproducts = () => {
    fetch(api_url)
      .then((res) => res.json())
      .then((data) => setProduct(data.products));
  };
  useEffect(() => {
    Getproducts();
  }, []);
  return (
    <div className="container">
      <h3>Products</h3>
      <div className="d-flex flex-wrap">
        {Product.map((product) => {
          return (
            <div className="col" key={product.id}>
              <Cards product={product} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default Products;
