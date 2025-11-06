import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const Featured = () => {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/products?limit=4")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching featured products:", err);
        setLoading(false);
      });
  }, []);

  return (
    <section className="text-center bg-gray-50 py-10 px-4">
      <h1 className="text-3xl font-bold mb-8">Featured Products</h1>

      {loading ? (
        <p className="text-gray-500">Loading products...</p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />
              <h4 className="text-xl font-semibold mb-2">{product.name}</h4>
              <p className="text-gray-600 text-sm mb-2">
                {product.description}
              </p>
              <h5 className="text-orange-500 text-lg font-bold mb-4">
                ₹{product.price}
              </h5>
              <button
                onClick={() => addToCart(product)}
                className="py-2 px-5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Featured;
