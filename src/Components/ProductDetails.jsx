import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

function ProductDetails() {
  const { productId } = useParams();
  const api_url = "https://dummyjson.com/products";
  const [product, setProduct] = useState({});
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    fetch(`${api_url}/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProduct(data);
        setMainImage(data.thumbnail); // الصورة الأساسية
      });
  }, [productId]);

  return (
    <div className="container mt-5">
      <div className="row">
        {/* --- الصور --- */}
        <div className="col-md-6">
          {/* الصورة الرئيسية */}
          <img
            src={mainImage}
            alt="product"
            className="img-fluid mb-3 main-image"
            style={{ borderRadius: "10px", width: "100%" }}
          />

          {/* صور صغيرة تحتها */}
          <div className="d-flex gap-2">
            {product.images &&
              product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt="thumb"
                  onClick={() => setMainImage(img)}
                  style={{
                    width: "80px",
                    height: "80px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    border:
                      mainImage === img ? "2px solid blue" : "1px solid #ccc",
                  }}
                />
              ))}
          </div>
        </div>

        {/* --- بيانات المنتج --- */}
        <div className="col-md-6">
          <h2>{product.title}</h2>
          <p>{product.description}</p>
          <h3>${product.price}</h3>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
