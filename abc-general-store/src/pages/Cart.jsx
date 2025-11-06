import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, totalAmount, clearCart } = useCart();

  return (
    <div className="min-h-[80vh] flex flex-col justify-between max-w-6xl mx-auto p-6">
      <div>
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Your Cart</h1>

        {cart.length === 0 ? (
          <p className="text-gray-600 text-lg">Your cart is empty.</p>
        ) : (
          <>
            <div className="space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-3"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">{item.name}</h3>
                    <p className="text-gray-600">
                      ₹{item.price} × {item.quantity}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-800 font-medium"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-800">
                Total: ₹{totalAmount.toFixed(2)}
              </h2>
              <div className="space-x-4">
                <button
                  onClick={clearCart}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded-lg"
                >
                  Clear Cart
                </button>
                <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
