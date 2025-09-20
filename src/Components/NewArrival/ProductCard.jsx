import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, onAddToCart }) => {
  const navigate = useNavigate();

  return (
    <div
      className="bg-white border border-green-200 rounded-xl shadow hover:shadow-lg transition p-4 flex flex-col items-center group relative cursor-pointer"
      onClick={() => navigate(`/product/${product.id}`)}
    >
      <img
        src={product.images ? product.images[0] : product.img}
        alt={product.name || product.title}
        className="w-40 h-40 object-contain rounded mb-3"
      />
      <h3 className="font-bold text-black text-lg mb-1 text-center">
        {product.name || product.title}
      </h3>
      <div className="flex items-center mb-1">
        <span className="text-yellow-500 text-base mr-1">
          {'★'.repeat(product.rating)}{'☆'.repeat(5 - product.rating)}
        </span>
        <span className="text-gray-500 text-xs ml-2">{product.rating}/5</span>
      </div>
      <p className="text-green-700 font-semibold mb-1">Rs. {product.price}</p>
      <p className="text-gray-500 text-xs mb-2 text-center line-clamp-2">
        {product.description}
      </p>
      <button
        className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto"
        onClick={onAddToCart}
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;