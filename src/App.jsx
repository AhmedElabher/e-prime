// import "./App.css";

import { Route, Routes } from "react-router-dom";
import Landing from "./Components/Landing";
import Header from "./Components/Nav";
import ProductDetails from "./Components/ProductDetails";
import Footer from "./Components/Footer";
import { useEffect, useState } from "react";
import CartPage from "./Components/CartPage";
import Contact from "./Components/Contact";

function App() {
  const api_url = "https://dummyjson.com/products";
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const GetProducts = () => {
    fetch(api_url)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  };

  const GetCategories = () => {
    fetch(`${api_url}/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data));
  };

  const GetProductsinCategory = (slug) => {
    fetch(`${api_url}/category/${slug}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  };

  useEffect(() => {
    GetProducts();
    GetCategories();
  }, []);
  return (
    <div className="app">
      <Header
        GetProductsinCategory={GetProductsinCategory}
        categories={categories}
        GetProducts={GetProducts}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Landing
              products={products}
              categories={categories}
              GetProductsinCategory={GetProductsinCategory}
              GetProducts={GetProducts}
            />
          }
        />
        <Route path="product/:productId" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
