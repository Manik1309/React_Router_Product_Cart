import React, { useEffect, useState } from 'react';

const Cart = ({ cart, setCart }) => {
  const [total, setTotal] = useState(0);
  const [message, setMessage] = useState('');

  // Recalculate total whenever cart changes
  useEffect(() => {
    const sum = cart.reduce((acc, cur) => {
      const price = Number(cur.price || 0);
      const qty = Number(cur.quantity || 1);
      return acc + price * qty;
    }, 0);
    setTotal(sum);
  }, [cart]);

  // Increase quantity for an item (adds quantity field if missing)
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: (Number(item.quantity) || 1) + 1 } : item
    );
    setCart(updated);
  };

  // Decrease quantity; if quantity becomes 0 remove the item
  const decreaseQty = (id) => {
    const updated = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: Math.max((Number(item.quantity) || 1) - 1, 0) } : item
      )
      .filter((item) => Number(item.quantity || 1) > 0); // remove items with 0 qty
    setCart(updated);
  };

  // Remove an item from cart
  const removeItem = (id) => {
    setCart(cart.filter((c) => c.id !== id));
  };

  // Simulated buy: confirm, then clear cart and show success message
  const handleBuy = () => {
    if (cart.length === 0) {
      setMessage('Your cart is empty.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }

    const confirmed = window.confirm(
      `Confirm purchase for Rs ${total.toFixed(2)} ?`
    );
    if (!confirmed) return;

    // simulate checkout: clear cart and show success
    setCart([]);
    setMessage('Purchase successful! Thank you for your order.');
    setTimeout(() => setMessage(''), 4000);
  };

  return (
    <>
      <h1 className="text-2xl font-extrabold mb-4">Cart Products</h1>

      <div className="flex flex-col p-2 space-y-3">
        {cart.length === 0 ? (
          <div className="text-gray-500">Your cart is empty.</div>
        ) : (
          cart.map((product) => {
            const qty = Number(product.quantity || 1);
            return (
              <div
                className="flex items-center gap-4 p-3 border rounded-md"
                key={product.id}
              >
                <div className="w-24 h-24 flex-shrink-0 bg-white/50 rounded-md overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="text-sm font-semibold">{product.title}</h3>
                  <p className="text-red-700 font-bold">
                    Rs {Number(product.price).toFixed(2)}
                  </p>

                  <div className="mt-2 inline-flex items-center gap-2">
                    <button
                      onClick={() => decreaseQty(product.id)}
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                      aria-label={`Decrease quantity of ${product.title}`}
                    >
                      −
                    </button>

                    <div className="px-3 py-1 border rounded text-sm">
                      {qty}
                    </div>

                    <button
                      onClick={() => increaseQty(product.id)}
                      className="px-2 py-1 border rounded hover:bg-gray-100"
                      aria-label={`Increase quantity of ${product.title}`}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <div className="text-sm text-gray-600">
                    Subtotal: Rs {(Number(product.price) * qty).toFixed(2)}
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => removeItem(product.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h2 className="text-xl font-extrabold">
          Total Amount Rs: {total.toFixed(2)}
        </h2>

        <div className="flex items-center gap-3">
          <button
            onClick={handleBuy}
            className={`px-4 py-2 rounded text-white font-semibold ${cart.length === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'}`}
            disabled={cart.length === 0}
          >
            Buy
          </button>

          <button
            onClick={() => setCart([])}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-black font-medium"
            disabled={cart.length === 0}
          >
            Clear Cart
          </button>
        </div>
      </div>

      {message && (
        <div className="mt-4 p-3 bg-green-100 text-green-800 rounded">
          {message}
        </div>
      )}
    </>
  );
};

export default Cart;
