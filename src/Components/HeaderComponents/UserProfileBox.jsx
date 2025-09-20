import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const UserProfileBox = ({ onClose }) => (
  <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-white border border-green-200 rounded-xl shadow-2xl z-50 p-6 w-80 flex flex-col items-center">
    <FaUserCircle className="text-6xl text-green-700 mb-2" />
    <div className="font-bold text-lg text-black mb-1">John Doe</div>
    <div className="text-gray-600 text-sm mb-2">johndoe@email.com</div>
    <div className="text-green-700 font-semibold mb-4">Premium Member</div>
    <button
      className="mt-2 px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
      onClick={onClose}
    >
      Close
    </button>
  </div>
);

export default UserProfileBox;