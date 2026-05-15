import { useEffect, useState } from "react";

function ProductSection() {

  const [products, setProducts] = useState([]);

  useEffect(() => {

    fetch("https://dummyjson.com/products/category/womens-dresses")
      .then((res) => res.json())
      .then((data) => {

        console.log(data);

        setProducts(data.products || []);

      })
      .catch((error) => {
        console.log("Error:", error);
      });

  }, []);

  return (
    <section className="products-section">

      <h2 className="section-title">
        Trending Fashion
      </h2>

      <div className="pinterest-grid">

        {
          products.map((product) => (

            <div className="pinterest-card" key={product.id}>

              <img
                src={product.thumbnail}
                alt={product.title}
              />

              <div className="card-content">

                <h3>{product.title}</h3>

                <p className="price">
                  ₹ {product.price}
                </p>

                <button>
                  Add To Cart
                </button>

              </div>

            </div>
          ))
        }

      </div>

    </section>
  );
}

export default ProductSection;