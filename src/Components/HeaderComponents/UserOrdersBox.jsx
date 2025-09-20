import React from 'react';
import { FaBoxOpen } from 'react-icons/fa';

const UserOrdersBox = ({ orders = [], onClose }) => (
  <div className="fixed top-32 left-1/2 -translate-x-1/2 bg-white border border-green-200 rounded-xl shadow-2xl z-50 p-6 w-96 flex flex-col items-center">
    <FaBoxOpen className="text-5xl text-green-700 mb-2" />
    <div className="font-bold text-lg text-black mb-3">Your Orders</div>
    {orders.length === 0 ? (
      <div className="text-gray-500 mb-4">You have no placed orders.</div>
    ) : (
      <ul className="w-full">
        {orders.map(order => (
          <li key={order.id} className="mb-2 border-b pb-2">
            <div className="font-semibold text-black">{order.product}</div>
            <div className="text-sm text-gray-600">Date: {order.date}</div>
            <div className="text-green-600 text-sm">{order.status}</div>
          </li>
        ))}
      </ul>
    )}
    <button
      className="mt-4 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
      onClick={onClose}
    >
      Close
    </button>
  </div>
);

export default UserOrdersBox;