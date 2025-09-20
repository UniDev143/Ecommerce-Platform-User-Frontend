import React from 'react';
import { FaEnvelope, FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';

const Subscription = () => (
  <section className="w-full bg-gradient-to-r from-green-700 to-green-500 py-16 px-4 flex flex-col md:flex-row items-center justify-between">
    <div className="flex-1 max-w-xl text-white">
      <div className="text-lg mb-2 font-semibold">$20 discount for your first order</div>
      <h2 className="text-4xl md:text-5xl font-bold mb-4">Join our newsletter and get...</h2>
      <p className="text-white/80 mb-8 text-lg">
        Join our email subscription now to get updates on promotions and coupons.
      </p>
      <form className="flex items-center bg-white rounded-lg overflow-hidden max-w-lg">
        <div className="flex items-center px-4">
          <FaEnvelope className="text-gray-400 text-xl" />
        </div>
        <input
          type="email"
          placeholder="Your Email Address"
          className="flex-1 py-3 px-2 outline-none text-gray-700 text-lg bg-white"
        />
        <button
          type="submit"
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-7 py-4 transition"
        >
          Subscribe
        </button>
      </form>
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mt-10">
        <a href="#" className="bg-white text-green-700 hover:bg-green-700 hover:text-white rounded-full p-3 shadow transition">
          <FaFacebookF size={22} />
        </a>
        <a href="#" className="bg-white text-green-700 hover:bg-green-700 hover:text-white rounded-full p-3 shadow transition">
          <FaInstagram size={22} />
        </a>
        <a href="#" className="bg-white text-green-700 hover:bg-green-700 hover:text-white rounded-full p-3 shadow transition">
          <FaTwitter size={22} />
        </a>
      </div>
    </div>
    <div className="flex-1 flex justify-end mt-10 md:mt-0">
      <img
        src="https://cdni.iconscout.com/illustration/premium/thumb/newsletter-subscription-6333356-5229650.png"
        alt="Newsletter"
        className="max-w-md w-full h-auto"
        draggable="false"
      />
    </div>
  </section>
);

export default Subscription;