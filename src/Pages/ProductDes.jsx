import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import products from '../data/products';
import Header from '../Components/HeaderComponents/Header';
import { FaStar, FaHeart, FaShare } from 'react-icons/fa';

const ProductDes = () => {
  const { id } = useParams();
  const [productsState, setProductsState] = useState(products);
  const product = productsState.find(p => p.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState('White');
  const [giftWrap, setGiftWrap] = useState(false);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return <div>Product not found</div>;
  }

  const colors = ['White', 'Black'];
  const originalPrice = Math.floor(product.price * 1.3);
  const discount = Math.floor(((originalPrice - product.price) / originalPrice) * 100);

  // Function to add product to cart
  const handleAddToCart = () => {
    setProductsState(prevProducts =>
      prevProducts.map(p =>
        p.id === product.id
          ? { ...p, addToCart: true }
          : p
      )
    );
    // Optional: Show success message or redirect
    alert('Product added to cart!');
  };

  return (
    <div>
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative bg-gray-100 rounded-lg p-4">
              <img
                src={product.images[selectedImage] || product.images[0]}
                alt={product.name}
                className="w-full h-96 object-contain"
              />
              <div className="absolute bottom-4 right-4 bg-gray-800 text-white px-2 py-1 rounded text-sm">
                {selectedImage + 1} / {product.images.length}
              </div>
            </div>
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className={`w-20 h-20 object-contain rounded cursor-pointer border-2 p-1 ${
                    selectedImage === idx ? 'border-blue-500' : 'border-gray-200'
                  }`}
                  onClick={() => setSelectedImage(idx)}
                />
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < product.rating ? 'text-yellow-400' : 'text-gray-300'} />
                  ))}
                </div>
                <span className="text-gray-600">{product.rating}.0 | 1 Review</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">Priceoye Price</p>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold text-gray-900">Rs {product.price.toLocaleString()}</span>
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-gray-400 line-through">Rs {originalPrice.toLocaleString()}</span>
                  <span className="text-green-600 font-semibold">{discount}% OFF</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">Availability</p>
                <p className="text-green-600 font-semibold">In Stock</p>
              </div>
            </div>

          {/* Product Info */}
            <div className="space-y-2 text-sm text-gray-600">
              <p><strong>Upload Date:</strong> {new Date(product.listedAt).toLocaleDateString()}</p>
              <p><strong>Description:</strong> {product.description}</p>
              <p><strong>Category:</strong> {product.type}</p>
            </div>

            {/* Gift Wrap */}
            <div className="border border-orange-300 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="w-4 h-4"
                  />
                  <div>
                    <p className="font-semibold">Add Gift Wrap</p>
                    <p className="text-sm text-gray-600">Cost: Rs 199</p>
                    <p className="text-sm text-gray-600">Make it Memorable - Add Gift Wrapping!</p>
                  </div>
                </div>
                <img src="https://via.placeholder.com/60x40" alt="Gift wrap" className="w-15 h-10 rounded" />
              </div>
            </div>

            {/* Add to Cart */}
            <button 
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition"
              onClick={handleAddToCart}
            >
              {product.addToCart ? 'Added to Cart' : 'Add to Cart'}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDes;