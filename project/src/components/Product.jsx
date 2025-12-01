import React from 'react';

const Product = ({ product, cart, setCart }) => {
  const title = product.title.length > 25 ? product.title.substring(0, 20) + '..' : product.title;

  const inCart = cart.some((c) => c.id === product.id);

  const addCart = () => setCart([...cart, product]);
  const removeCart = () => setCart(cart.filter((c) => c.id !== product.id));

  return (
    <div className="w-48 h-auto border border-sky-200 rounded-md overflow-hidden shadow-sm">
      <div className="p-3 flex justify-center items-center h-28 bg-white">
        <img src={product.image} alt={product.title} className="max-h-full object-contain" />
      </div>

      <div className="p-3">
        <h5 className="text-sm font-medium mb-2">{title}</h5>
        <p className="text-red-700 font-bold mb-3">Price : Rs {Number(product.price).toFixed(2)}</p>

        {inCart ? (
          <button
            onClick={removeCart}
            className="w-full px-3 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700"
          >
            Remove Cart
          </button>
        ) : (
          <button
            onClick={addCart}
            className="w-full px-3 py-2 bg-teal-400 text-black rounded text-sm hover:bg-teal-500"
          >
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
};

export default Product;
