import React from 'react';
import { FaHeart, FaExpand, FaStar } from 'react-icons/fa';

const CartCard = ({ item, onRemove }) => (
  <div className="flex items-center bg-gray-100 rounded-2xl shadow p-4 mb-4 w-full max-w-5xl relative">
    {/* Discount Badge */}
    <span className="absolute top-3 left-3 bg-cyan-500 text-white text-xs font-bold px-3 py-1 rounded-full">
      10%
    </span>
    {/* Product Image */}
    <div className="relative">
      <img
        src={item.images ? item.images[0] : item.img}
        alt={item.name || item.title}
        className="w-32 h-40 object-cover rounded-xl"
      />
      {/* Expand Icon */}
      <button className="absolute top-2 right-2 bg-white rounded-full p-2 shadow hover:bg-gray-200 transition">
        <FaExpand className="text-gray-500" />
      </button>
    </div>
    {/* Product Info */}
    <div className="flex-1 ml-8 flex flex-col justify-center">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg text-black truncate">{item.name || item.title}</h3>
        {/* Heart Icon */}
        <button 
          className="ml-4 bg-white rounded-full p-2 shadow hover:bg-pink-100 transition"
          onClick={onRemove}
        >
          <FaHeart className="text-pink-500 text-xl" />
        </button>
      </div>
      <div className="text-green-600 font-semibold mt-1">In Stock</div>
      {/* Rating */}
      <div className="flex items-center mt-1">
        {[1,2,3,4,5].map((star) => (
          <FaStar
            key={star}
            className={`mr-1 ${star <= item.rating ? 'text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
        <span className="ml-2 text-gray-500 text-sm">{item.rating}.0</span>
      </div>
      {/* Price */}
      <div className="mt-2 flex items-center gap-3">
        <span className="text-gray-400 line-through font-semibold">Rs {Math.floor(item.price * 1.3)}</span>
        <span className="text-red-500 font-bold text-lg">Rs {item.price}</span>
      </div>
    </div>
  </div>
);

export default CartCard;