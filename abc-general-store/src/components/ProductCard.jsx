import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 text-center">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover mb-3 rounded-md"
      />
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <p className="text-sm text-gray-600 mb-2">{product.description}</p>
      <p className="text-gray-900 font-bold mb-3">₹{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
